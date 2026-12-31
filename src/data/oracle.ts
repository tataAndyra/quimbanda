import { ancestralEntities } from './entities';
import { AncestralEntity } from '../types';
import { kingdomCombinations28, KingdomCombination, kingdoms } from './kingdoms';
import { herbsData } from './herbs';
import { kingdomArcana } from './kingdomArcana';
import { caidaQuestions } from './caidaQuestions';
import {
  REINO_ORACULAR_NUCLEO,
  composeOracularSentence,
  getDirectionalCrossing,
  getGoldenRuleReminder,
  type DirectionalCrossing,
} from './oracleGrammar';
import { buildOraclePrevisao } from './oraclePredictions';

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
    principle: 'Cruzamento de caminhos',
    essentialQuestion: 'Que caminhos existem e qual deles será escolhido?',
    movement: 'Escolher, abrir, fechar, redirecionar',
    humanField: 'Decisão, caminho que abre e caminho que fecha, conversa e acordo',
    essence: 'Escolha • Caminho • Acordo • Mudança de rumo',
    keyPhrase: 'A Encruzilhada mostra opções e pede uma escolha.',
    positive: [
      'caminho novo aberto',
      'chance de ganhar que dá para pegar',
      'alternativa para uma situação travada',
      'cabeça clara para escolher o caminho',
      'gente nova chegando e acordo bom de fechar',
      'comunicação mais direta'
    ],
    negative: [
      'indecisão ou dificuldade para avançar',
      'força espalhada em caminho demais',
      'caminho demais aberto e nenhum fechado',
      'escolha sem avaliar as consequências',
      'promessa que não bate e conversa pela metade',
      'corre-corre sem rumo'
    ],
    lovePositive: 'Conversa clara e decisão dos dois sobre o rumo da relação.',
    loveNegative: 'Indecisão, promessa não cumprida e dificuldade de escolher entre ficar e partir.',
    workPositive: 'Contato, proposta e negociação andam.',
    workNegative: 'Força espalhada, proposta que não fecha e cabeça em tudo ao mesmo tempo.',
    spiritual: 'Fundamento: abertura e escolha de caminho na Encruzilhada, com a guarda de quem responde na rua.'
  },
  2: {
    id: 'cruzeiro',
    name: 'Reino dos Cruzeiros',
    number: 2,
    principle: 'Travessia',
    essentialQuestion: 'O que precisa ser atravessado para chegar ao outro lado?',
    movement: 'Atravessar, comunicar, transferir, mediar',
    humanField: 'Passagem, limite, guarda e mudança de lugar na vida',
    essence: 'Passagem • Limite • Guarda • Travessia',
    keyPhrase: 'O Cruzeiro guarda a passagem e cobra respeito ao limite.',
    positive: [
      'passagem guardada na hora de atravessar',
      'força para passar pela barreira',
      'saída de um lugar da vida para outro',
      'gente certa para ajudar a atravessar',
      'acerto de limite que estava pendente'
    ],
    negative: [
      'passagem travada e travessia pela metade',
      'dificuldade para decidir entre duas situações',
      'demora para terminar de atravessar',
      'ninguém sabe quem ajuda a atravessar',
      'limite que a pessoa ainda não pôs'
    ],
    lovePositive: 'A relação anda e muda de lugar: assume, mora junto ou acerta de vez.',
    loveNegative: 'Briga sem acerto e rumo da relação sem definição.',
    workPositive: 'Mudança de função e lugar novo no trabalho.',
    workNegative: 'Atraso, barreira e disputa de responsabilidade.',
    spiritual: 'Fundamento: guarda de passagem e limite nos Cruzeiros, com corte de demanda atravessada.'
  },
  3: {
    id: 'matas',
    name: 'Reino das Matas',
    number: 3,
    principle: 'Terra viva e território',
    essentialQuestion: 'O que está vivo, crescendo, escondido ou buscando sobreviver?',
    movement: 'Crescer, ocultar, regenerar, caçar, sobreviver',
    humanField: 'Corpo, saber de ofício, sustento e o que a terra dá',
    essence: 'Mata • Raiz • Sustento • Crescimento devagar • Guarda',
    keyPhrase: 'A Mata guarda o território e faz crescer devagar, com raiz.',
    positive: [
      'força voltando devagar',
      'trabalho crescendo firme, sem pressa',
      'pessoa se sustentando sozinha e aguentando o peso',
      'saber de ofício usado na hora certa',
      'material na mão e saber para usar'
    ],
    negative: [
      'coisa escondida que ainda não apareceu',
      'entrar em chão que não conhece, sem preparo',
      'reação impulsiva ou conflito por território',
      'crescer de um lado e deixar o resto largado',
      'isolamento ou falta de preparo'
    ],
    lovePositive: 'Lealdade, cuidado e crescimento dos dois.',
    loveNegative: 'Ciúme, controle e segredo pesam na relação.',
    workPositive: 'Trabalho crescendo devagar, com saber de ofício e sustento na mão.',
    workNegative: 'Cansaço, falta de material e condição que trava o trabalho.',
    spiritual: 'Fundamento: folha, raiz, tronco e chão de mata, com guarda do território.'
  },
  4: {
    id: 'cemiterio',
    name: 'Reino da Kalunga Pequena (Cemitério)',
    number: 4,
    principle: 'Fim e terra que recebe',
    essentialQuestion: 'O que acabou, o que precisa acabar e o que a terra já recebeu?',
    movement: 'Acabar, desfazer, enterrar o que morreu, igualar',
    humanField: 'Fim do que acabou, perda, luto e ilusão desfeita',
    essence: 'Fim • Terra • O que volta para o chão',
    keyPhrase: 'A Kalunga Pequena encerra o que acabou e recebe na terra.',
    positive: [
      'fim de um tempo que já não funciona',
      'corte de costume que faz mal',
      'vida refeita desde a base',
      'aprendizado a partir de uma perda',
      'casa e contas postas em ordem depois do fim'
    ],
    negative: [
      'dificuldade de aceitar que acabou',
      'luto que pesa no corpo e na rotina',
      'dinheiro e força apodrecendo por insistir no que morreu',
      'mágoa guardada travando o passo',
      'segurar situação que já não funciona'
    ],
    lovePositive: 'Fim do jeito antigo da relação ou separação combinada, sem briga.',
    loveNegative: 'Desgaste, medo de encerrar e conflito que precisa ser visto de frente.',
    workPositive: 'Fechar o que dá prejuízo e pôr dívida e trabalho em ordem.',
    workNegative: 'Perda e trabalho que não se sustenta e precisa fechar.',
    spiritual: 'Fundamento: encerramento na Kalunga Pequena, terra recebendo o que acabou.'
  },
  5: {
    id: 'almas',
    name: 'Reino das Almas',
    number: 5,
    principle: 'Continuidade dos mortos',
    essentialQuestion: 'O que do passado continua presente?',
    movement: 'Lembrar, conduzir, influenciar, reparar',
    humanField: 'Ancestralidade, memória, dor antiga e herança de família',
    essence: 'Memória • Ancestralidade • Morto que continua',
    keyPhrase: 'As Almas trazem o morto e a memória da família para a mesa.',
    positive: [
      'amparo e aviso dos ancestrais',
      'lição tirada do erro antigo',
      'acerto com a própria história e com a raiz',
      'escuta do sonho, do arrepio e da lembrança',
      'corte da dor que vem se repetindo na família'
    ],
    negative: [
      'passado bagunçando a vida de hoje',
      'culpa e remorso que não soltam',
      'repetição do mesmo erro da família',
      'morto ou pendência antiga pesando, a confirmar no jogo inteiro',
      'não viver o hoje, preso no que já foi'
    ],
    lovePositive: 'Relação sustentada por lealdade e história vivida junto.',
    loveNegative: 'Mágoa antiga e questão de família pesam na relação.',
    workPositive: 'Apoio em conhecimento e prática transmitidos pela família.',
    workNegative: 'Pendência de família e crença antiga pesam na decisão de dinheiro.',
    spiritual: 'Fundamento: Bakulu e memória dos mortos; cobrança de morto só se confirma no jogo inteiro.'
  },
  6: {
    id: 'lira',
    name: 'Reino da Lira',
    number: 6,
    principle: 'Rua, desejo e dinheiro girando',
    essentialQuestion: 'O que está sendo desejado, vendido, falado e posto para girar entre as pessoas?',
    movement: 'Atrair, convencer, trocar, conquistar, negociar',
    humanField: 'Dinheiro, sexo, arte, venda, noite, nome na rua e palavra que convence',
    essence: 'Rua • Desejo • Dinheiro • Palavra • Nome conhecido',
    keyPhrase: 'A Lira gira desejo, dinheiro e palavra na rua.',
    positive: [
      'palavra boa e jeito para negociar',
      'venda andando e dinheiro girando',
      'nome conhecido no trabalho e respeito na rua',
      'jeito para fechar acordo sem briga',
      'prazer e gente por perto'
    ],
    negative: [
      'aparência que engana, promessa vazia e conversa torta',
      'relação só por dinheiro ou só por sexo',
      'gasto para aparecer, conta estourada e dívida',
      'vício da noite e necessidade de aplauso dos outros',
      'falta de compromisso ou de clareza'
    ],
    lovePositive: 'Atração, prazer e os dois se vendo e se querendo.',
    loveNegative: 'Falta de compromisso, infidelidade e expectativa desencontrada.',
    workPositive: 'Venda, arte e palavra girando: cliente chega e dinheiro anda.',
    workNegative: 'Gasto por aparência, aposta arriscada e acordo pouco claro.',
    spiritual: 'Fundamento: encanto, atração, palavra e dinheiro na Lira, sob Exu Lucifér e Maria Padilha.'
  },
  7: {
    id: 'praia',
    name: 'Reino da Praia (Kalunga Grande)',
    number: 7,
    principle: 'Água que vai e volta',
    essentialQuestion: 'O que está se movimentando, chegando, partindo ou mudando de forma?',
    movement: 'Mexer, levar, dissolver, renovar, espalhar',
    humanField: 'Viagem, distância, sentimento, venda para longe e começo novo',
    essence: 'Maré • Viagem • Renovação • Distância',
    keyPhrase: 'A Praia mexe com viagem, distância e maré que renova.',
    positive: [
      'chance vinda de longe e praça nova para vender',
      'viagem ou mudança que pode abrir caminho',
      'alívio de tensão depois da lavagem nas águas',
      'dinheiro girando na venda e no trato com gente',
      'jeito de se firmar em lugar novo'
    ],
    negative: [
      'instabilidade e plano mudando toda hora',
      'sentimento subindo e descendo e atrapalhando a decisão',
      'dinheiro entrando e saindo sem ficar guardado',
      'plano que muda toda hora e nada firma',
      'humor e dinheiro subindo e descendo como maré'
    ],
    lovePositive: 'Relação que se renova, viagem ou aproximação de longe.',
    loveNegative: 'Insegurança, distância e futuro da relação sem clareza.',
    workPositive: 'Negócio com outra região, turismo e comércio à distância andam.',
    workNegative: 'Dinheiro instável, contrato incerto e rumo pouco claro.',
    spiritual: 'Fundamento: águas da Kalunga Grande, Rei e Rainha das Praias, Marinheiros e Povo do Mar.'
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
    essentialQuestion: 'Quem é a pessoa agora: como estão cabeça, atitude e firmeza?',
    description: 'Como estão pensamento, clareza, atitude, força e capacidade de decidir agora.',
    spiritualFocus: 'Cabeça, coroa e guarda: demanda sobre o pensamento, inveja e peso que confunde a decisão.',
    materialFocus: 'Postura na rua, cabeça clara para negociar, promessa cumprida e decisão sustentada.'
  },
  {
    id: 2,
    title: '2ª Caída: Vida Amorosa & Sentimental',
    theme: 'Vida Amorosa & Sentimental',
    essentialQuestion: 'Como estão atração, sentimento, desejo e acordo no amor?',
    description: 'Atração, reconciliação, desejo e acordo afetivo entre duas pessoas.',
    spiritualFocus: 'Demanda, encanto ou morto pesando sobre a relação, e mágoa antiga pedindo limpeza.',
    materialFocus: 'Convivência, rotina dos dois, fidelidade, escolha entre ficar e partir e compromisso concreto.'
  },
  {
    id: 3,
    title: '3ª Caída: Dinheiro, Trabalho & Sustento',
    theme: 'Dinheiro, Trabalho & Sustento',
    essentialQuestion: 'Como estão sustento, dinheiro, trabalho, contrato e conta para pagar?',
    description: 'Trabalho, venda, renda, bem guardado, contrato novo e dinheiro girando ou travado.',
    spiritualFocus: 'Caminho de dinheiro aberto ou travado por demanda, inveja ou guarda fraca.',
    materialFocus: 'Contrato, venda, cliente, patrão, gasto controlado, dívida e trabalho feito todo dia.'
  },
  {
    id: 4,
    title: '4ª Caída: Saúde & Espiritualidade',
    theme: 'Saúde & Espiritualidade',
    essentialQuestion: 'Como estão força do corpo, saúde, descanso e guarda do corpo?',
    description: 'Força do corpo, saúde, sono, costume do dia a dia e guarda do corpo.',
    spiritualFocus: 'Peso no corpo, demanda e guarda fraca pedindo limpeza, junto do cuidado com a saúde.',
    materialFocus: 'Descanso, sono, rotina certa, exame e médico quando o sintoma pede.'
  },
  {
    id: 5,
    title: '5ª Caída: Vitória & Demanda',
    theme: 'Vitória & Demanda',
    essentialQuestion: 'Há demanda ou inimigo agindo? Como a pessoa passa pela trava e vence?',
    description: 'Como enfrentar inimigo, concorrente e oposição; corte de demanda e vitória.',
    spiritualFocus: 'Demanda, inveja acumulada e ataque escondido pedindo limpeza e guarda reforçada.',
    materialFocus: 'Concorrente, disputa, processo na justiça, prova guardada e jeito de passar pelo rival.'
  },
  {
    id: 6,
    title: '6ª Caída: Destino & Caminhos',
    theme: 'Destino & Caminhos',
    essentialQuestion: 'Para onde a pessoa está caminhando e o que vem das escolhas já feitas?',
    description: 'Rumo daqui para frente, resultado das decisões e consequência do que já foi feito.',
    spiritualFocus: 'Caminho andando ou travado na guarda de quem protege a estrada.',
    materialFocus: 'Mudança de rumo, viagem, contrato, chance nova e plano para os próximos anos.'
  },
  {
    id: 7,
    title: '7ª Caída: Ancestralidade & Raiz de Coroa',
    theme: 'Ancestralidade & Raiz de Coroa',
    essentialQuestion: 'Qual é a linhagem ancestral, o que ela cobra e o que ela sustenta — e quem são as possibilidades a confirmar jogando?',
    description: 'Antepassados (Bakulu), herança familiar e padrão da linhagem. A 7ª caída mostra a linhagem e as possibilidades; quem é o Exu e quem é a Pombagira se confirma jogando de novo, um jogo para cada um.',
    spiritualFocus: 'Ancestralidade e coroa: linhagem que sustenta, pendência que cobra e recado dos ancestrais.',
    materialFocus: 'Corte do erro que se repete na família, honra aos antepassados, casa e sustento firmados.'
  }
];

export const extraAncestralCaidasDefinitions: CaidaDefinition[] = [
  {
    id: 8,
    title: '8ª Caída Extra: Exu Ancestral',
    theme: 'Exu Ancestral (Entidade que Acompanha)',
    essentialQuestion: 'Qual é o Exu ancestral que acompanha a pessoa e como ele se apresenta na mesa?',
    description: 'Caída extra exclusiva da mesa do Tata para descobrir e confirmar o Exu ancestral que acompanha a pessoa, sua ponte de Reino e o que ele pede.',
    spiritualFocus: 'Identificação e confirmação do Exu de frente/ancestralidade que guarda os caminhos e a coroa.',
    materialFocus: 'Postura na rua, palavra cumprida, ofício e conduta concreta exigida pelo Exu que acompanha.'
  },
  {
    id: 9,
    title: '9ª Caída Extra: Pombagira Ancestral',
    theme: 'Pombagira Ancestral (Entidade que Acompanha)',
    essentialQuestion: 'Qual é a Pombagira ancestral que acompanha a pessoa e como ela se apresenta na mesa?',
    description: 'Caída extra exclusiva da mesa do Tata para descobrir e confirmar a Pombagira ancestral que acompanha a pessoa, sua ponte de Reino e o que ela pede.',
    spiritualFocus: 'Identificação e confirmação da Pombagira de frente/ancestralidade que guarda a defesa, o brilho e os vínculos.',
    materialFocus: 'Limites claros, valor próprio, discernimento afetivo e defesa prática exigida pela Pombagira que acompanha.'
  }
];

export function getCaidaDefinition(fallNumber: number): CaidaDefinition {
  return (
    caidasDefinitions.find((c) => c.id === fallNumber) ||
    extraAncestralCaidasDefinitions.find((c) => c.id === fallNumber) ||
    caidasDefinitions[0]
  );
}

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
      'Nenhum búzio abriu na cabeça, mas o Maioral abriu: a pessoa não mostra o jogo para fora, porém por dentro enxerga a situação. Não é hora de abrir caminho novo à força; a decisão certa nasce no reino para onde o tridente aponta, e é por ali que a cabeça firma.',
    negative:
      'Cabeça fechada e búzios fechados: confusão, pensamento girando e trava para decidir. Não force decisão agora nem prometa nada de cabeça quente; trabalho de limpeza primeiro, clareza depois, e só avance quando o pensamento abrir.'
  },
  2: {
    positive:
      'Nenhum búzio abriu no amor, mas o Maioral abriu: a relação não cresce sozinha nem por saudade. Se os dois quiserem de verdade, um passo concreto no reino do tridente — conversa, acordo ou corte do que pesa — destrava o que está parado.',
    negative:
      'Amor fechado dos dois lados da mesa: distância, silêncio ou desgaste comendo a relação. Não cobre abertura que o jogo não deu nem insista onde o outro não quer; trate o fato concreto e limpe a mágoa antes de qualquer cobrança.'
  },
  3: {
    positive:
      'Dinheiro sem porta aberta pelos búzios, mas Maioral aberto: nada vem fácil nem por sorte. Ganho só pelo ponto exato que o tridente marca — contrato certo, cobrança do que devem ou corte do gasto que sangra o caixa.',
    negative:
      'Trabalho e dinheiro travados: búzios fechados e Maioral fechado. Segure gasto e compromisso novo, feche a perda primeiro — conta vencida, prejuízo e dívida — e só depois tente ganhar de novo.'
  },
  4: {
    positive:
      'Corpo sem abertura dos búzios, mas Maioral aberto: vigor não sobra, mas não há sinal de tombo. Sustentação e cuidado contínuo, sem forçar além do que o corpo entrega, e médico se sintoma aparecer.',
    negative:
      'Corpo fechado nas duas leituras: cansaço, peso e trava. Descanse, cuide da saúde com exame e tratamento, faça a limpeza e não exija do corpo o que ele não está entregando.'
  },
  5: {
    positive:
      'Demanda sem porta aberta pelos búzios, mas guarda de pé: o adversário não encontra brecha, porque o Maioral aberto sustenta a defesa no reino do tridente. Sigilo e limite fechado mantêm essa guarda.',
    negative:
      'Tudo fechado contra: búzios e Maioral fechados. Não entre em disputa agora nem responda provocação; proteja-se, junte prova, faça a limpeza e só volte quando a guarda abrir.'
  },
  6: {
    positive:
      'Caminho sem búzios abertos, mas estrada marcada pelo tridente: não há leque de opções, há um rumo só, e ele está aberto. Siga esse rumo com passo concreto, sem inventar atalho nem abrir frente nova.',
    negative:
      'Destino travado: búzios e Maioral fechados. Não há rumo aberto agora; segurar o passo, corrigir a rota e limpar o peso vale mais do que avançar no escuro e assinar compromisso sem condição real.'
  },
  7: {
    positive:
      'Raiz sem búzios abertos, mas Maioral aberto: os ancestrais não abrem caminho novo nesta caída; sustentam pelo reino do tridente. Honre a linhagem, sustente a coroa e não cobre porta nova de quem já está segurando por trás.',
    negative:
      'Raiz fechada nas duas leituras: pendência da família pesa e o Maioral não alivia. Primeiro acerte a raiz e faça a limpeza; não cobre resposta da coroa enquanto o padrão antigo estiver aberto.'
  },
  8: {
    positive:
      'Todos os búzios brancos fecharam nesta 8ª caída extra e o Maioral abriu (+): o Exu Ancestral responde direto pelo Reino apontado pelo tridente, segurando a porteira sem cruzamento paralelo.',
    negative:
      'Todos os búzios brancos fecharam nesta 8ª caída extra e o Maioral fechou (−): o Exu Ancestral cobra limpeza e firmeza no Reino do tridente antes de liberar frente de caminho.'
  },
  9: {
    positive:
      'Todos os búzios brancos fecharam nesta 9ª caída extra e o Maioral abriu (+): a Pombagira Ancestral responde direto pelo Reino apontado pelo tridente, firmando a guarda e o brilho.',
    negative:
      'Todos os búzios brancos fecharam nesta 9ª caída extra e o Maioral fechou (−): a Pombagira Ancestral cobra limpeza e corte de ilusão no Reino do tridente antes de responder à frente.'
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
  const match = kingdomCombinations28.find(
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
  const definition = getCaidaDefinition(caidaStep);
  const caidaInsight = originKingdom?.oracleCaidas7.find((c) => c.caidaNumber === (caidaStep >= 8 ? 7 : caidaStep));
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

/**
 * Entidades possíveis de um cruzamento — REGRA ANTIGA do site, restaurada
 * a pedido do Tata (2026-12-29): tem que trazer as entidades que é
 * possível naquele cruzamento, sem faltar quem tem ligação com um dos
 * dois reinos. Ex.: Matas × Almas traz a Pombagira da Figueira, que
 * nasce nos Cruzeiros e é ligada às Matas pelo fundamento secundário.
 *
 * Ordem antiga exata, sem repetir ficha (dedupe por id):
 *   1. pontes diretas (primary num reino, secondary no outro, ou o contrário);
 *   2. todas com primary = reino de origem;
 *   3. todas com primary = reino de direção;
 *   4. todas com secondary contendo a origem OU a direção.
 * Reino puro (origem = direção): a mesma regra antiga literal — primeiro
 * quem nasce no reino, depois quem é ligado a ele pelo secondary.
 * Nenhuma entidade sem ligação primary/secondary com origem ou direção
 * entra na lista. directBridgeEntities continua sendo só o subconjunto
 * das pontes diretas (reino puro: quem nasce no reino).
 */
export function isDirectBridgeEntity(
  ent: AncestralEntity,
  primaryKey: KingdomId,
  crossedKey: KingdomId
): boolean {
  const pKey = normalizeKingdomKey(primaryKey);
  const cKey = normalizeKingdomKey(crossedKey);
  const entP = normalizeKingdomKey(ent.primaryKingdom);
  const entS = ent.secondaryKingdoms.map(normalizeKingdomKey);
  if (pKey === cKey) return entP === pKey;
  return (entP === pKey && entS.includes(cKey)) || (entP === cKey && entS.includes(pKey));
}

/** A entidade tem alguma ligação (primary ou secondary) com o cruzamento? */
export function isEntityLinkedToCrossing(
  ent: AncestralEntity,
  primaryKey: KingdomId,
  crossedKey: KingdomId
): boolean {
  const pKey = normalizeKingdomKey(primaryKey);
  const cKey = normalizeKingdomKey(crossedKey);
  const entP = normalizeKingdomKey(ent.primaryKingdom);
  const entS = ent.secondaryKingdoms.map(normalizeKingdomKey);
  return entP === pKey || entP === cKey || entS.includes(pKey) || entS.includes(cKey);
}

export type EntityCrossingGroup =
  | 'ponte-direta'
  | 'do-reino-origem'
  | 'do-reino-direcao'
  | 'ligada-secundario';

/** Em qual grupo do cruzamento a entidade entra (para organizar a lista). */
export function classifyEntityInCrossing(
  ent: AncestralEntity,
  primaryKey: KingdomId,
  crossedKey: KingdomId
): EntityCrossingGroup {
  const pKey = normalizeKingdomKey(primaryKey);
  const cKey = normalizeKingdomKey(crossedKey);
  const entP = normalizeKingdomKey(ent.primaryKingdom);
  if (pKey !== cKey && isDirectBridgeEntity(ent, pKey, cKey)) return 'ponte-direta';
  if (entP === pKey) return 'do-reino-origem';
  if (entP === cKey) return 'do-reino-direcao';
  return 'ligada-secundario';
}

const KINGDOM_ARTICLE: Record<KingdomId, { doReino: string; ligada: string; nasce: string; curto: string }> = {
  encruzilhada: { doReino: 'das Encruzilhadas', ligada: 'às Encruzilhadas', nasce: 'nas Encruzilhadas', curto: 'Encruzilhadas' },
  cruzeiro: { doReino: 'dos Cruzeiros', ligada: 'aos Cruzeiros', nasce: 'nos Cruzeiros', curto: 'Cruzeiros' },
  matas: { doReino: 'das Matas', ligada: 'às Matas', nasce: 'nas Matas', curto: 'Matas' },
  cemiterio: { doReino: 'da Kalunga Pequena', ligada: 'à Kalunga Pequena', nasce: 'na Kalunga Pequena', curto: 'Kalunga Pequena' },
  almas: { doReino: 'das Almas', ligada: 'às Almas', nasce: 'nas Almas', curto: 'Almas' },
  lira: { doReino: 'da Lira', ligada: 'à Lira', nasce: 'na Lira', curto: 'Lira' },
  praia: { doReino: 'da Praia', ligada: 'à Praia', nasce: 'na Praia', curto: 'Praia' },
};

/** De onde a entidade vem dentro do cruzamento, em linguagem simples. */
export function describeEntityBridge(
  ent: AncestralEntity,
  primaryKey: KingdomId,
  crossedKey: KingdomId
): string {
  const pKey = normalizeKingdomKey(primaryKey);
  const cKey = normalizeKingdomKey(crossedKey);
  const entP = normalizeKingdomKey(ent.primaryKingdom);
  const entS = ent.secondaryKingdoms.map(normalizeKingdomKey);
  const grupo = classifyEntityInCrossing(ent, pKey, cKey);

  if (grupo === 'ponte-direta') {
    const outro = entP === pKey ? cKey : pKey;
    return `Ponte direta ${KINGDOM_ARTICLE[entP].curto} → ${KINGDOM_ARTICLE[outro].curto}`;
  }
  if (grupo === 'do-reino-origem') {
    return pKey === cKey
      ? `Do Reino ${KINGDOM_ARTICLE[pKey].doReino} (reino puro)`
      : `Do Reino ${KINGDOM_ARTICLE[pKey].doReino} · origem`;
  }
  if (grupo === 'do-reino-direcao') {
    return `Do Reino ${KINGDOM_ARTICLE[cKey].doReino} · direção`;
  }
  // Ligada pelo fundamento secundário: nasce em outro reino e tem
  // ligação com a origem, com a direção, ou com as duas.
  const ligacoes: string[] = [];
  if (entS.includes(pKey)) ligacoes.push(KINGDOM_ARTICLE[pKey].ligada);
  if (cKey !== pKey && entS.includes(cKey)) ligacoes.push(KINGDOM_ARTICLE[cKey].ligada);
  if (ligacoes.length === 0) {
    return `Nasce ${KINGDOM_ARTICLE[entP].nasce} (sem ligação com este cruzamento)`;
  }
  return `Ligada ${ligacoes.join(' e ')} · nasce ${KINGDOM_ARTICLE[entP].nasce}`;
}

/** Título discreto de cada grupo da lista de possibilidades. */
export function describeCrossingGroup(
  grupo: EntityCrossingGroup,
  primaryKey: KingdomId,
  crossedKey: KingdomId
): string {
  const pKey = normalizeKingdomKey(primaryKey);
  const cKey = normalizeKingdomKey(crossedKey);
  if (grupo === 'ponte-direta') {
    return `Ponte direta ${KINGDOM_ARTICLE[pKey].curto} × ${KINGDOM_ARTICLE[cKey].curto}`;
  }
  if (grupo === 'do-reino-origem') {
    return pKey === cKey
      ? `Do Reino ${KINGDOM_ARTICLE[pKey].doReino} (reino puro)`
      : `Do Reino ${KINGDOM_ARTICLE[pKey].doReino} · origem`;
  }
  if (grupo === 'do-reino-direcao') {
    return `Do Reino ${KINGDOM_ARTICLE[cKey].doReino} · direção`;
  }
  return pKey === cKey
    ? `Ligadas ao Reino ${KINGDOM_ARTICLE[pKey].doReino} pelo fundamento secundário`
    : 'Ligadas ao cruzamento pelo fundamento secundário';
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
  const primaryOf = (ent: AncestralEntity) => normalizeKingdomKey(ent.primaryKingdom);
  const secondaryOf = (ent: AncestralEntity) => ent.secondaryKingdoms.map(normalizeKingdomKey);

  // Regra antiga exata, nesta ordem, dedupe por id.
  const bridges = ancestralEntities.filter((ent) => isDirectBridgeEntity(ent, pKey, cKey));
  const fromOrigin = ancestralEntities.filter((ent) => primaryOf(ent) === pKey);
  const fromDirection =
    pKey === cKey ? [] : ancestralEntities.filter((ent) => primaryOf(ent) === cKey);
  const linkedBySecondary = ancestralEntities.filter((ent) => {
    const sec = secondaryOf(ent);
    return sec.includes(pKey) || sec.includes(cKey);
  });

  const seen = new Set<string>();
  const ordered: AncestralEntity[] = [];
  for (const ent of [...bridges, ...fromOrigin, ...fromDirection, ...linkedBySecondary]) {
    if (seen.has(ent.id)) continue;
    seen.add(ent.id);
    ordered.push(ent);
  }

  return {
    allCrossingEntities: ordered,
    crossingExus: ordered.filter((e) => e.type === 'exu'),
    crossingPombagiras: ordered.filter((e) => e.type === 'pombagira'),
    directBridgeEntities: bridges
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

  // Possíveis da polaridade do jogo: dentro das possibilidades do
  // cruzamento pela regra antiga. Nunca entra entidade sem ligação
  // primary/secondary com a origem ou com a direção.
  const possibleEntities = allCrossingEntities.filter((ent) => ent.type === polarity);

  // Exu/Pombagira ancestral sai de dentro das possibilidades do
  // cruzamento (regra antiga), preferindo a ponte direta quando houver
  // ponte desse tipo: primeiro quem nasce na origem e cruza para a
  // direção; se não houver, quem nasce na direção e cruza de volta.
  // Sem ponte desse tipo, vale a ordem das possibilidades: quem nasce
  // na origem, depois quem nasce na direção, depois quem é ligado pelo
  // secondary. Reino puro: primeiro quem nasce no reino. Maioral e
  // moeda só escolhem qual das preferidas responde na frente. Sem
  // possibilidade do tipo: null (ausência honesta).
  const witnessOffset = (cast.maioral === 'positive' ? 0 : 1) + (isCoinSpiritual(cast.coin) ? 0 : 1);

  const resolveGuardianByType = (type: 'exu' | 'pombagira'): AncestralEntity | null => {
    const pool = type === 'exu' ? crossingExus : crossingPombagiras;
    if (pool.length === 0) return null;

    // Preferência: ponte direta desse tipo (reino puro: quem nasce no
    // reino), com quem nasce na origem na frente. Sem ponte, a ordem
    // antiga das possibilidades já põe origem, direção e ligadas.
    const bridgesOfType = directBridgeEntities.filter((ent) => ent.type === type);
    if (bridgesOfType.length > 0) {
      const originBridges = bridgesOfType.filter(
        (ent) => normalizeKingdomKey(ent.primaryKingdom) === pKey
      );
      const chosenPool = originBridges.length > 0 ? originBridges : bridgesOfType;
      return chosenPool[witnessOffset % chosenPool.length];
    }
    const originFirst = pool.filter(
      (ent) => normalizeKingdomKey(ent.primaryKingdom) === pKey
    );
    const chosenPool = originFirst.length > 0 ? originFirst : pool;
    return chosenPool[witnessOffset % chosenPool.length];
  };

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
      exuAncestral: resolveGuardianByType('exu'),
      pombagiraAncestral: resolveGuardianByType('pombagira')
    }
  };
}


/**
 * Nome está nas possibilidades deste cruzamento pela regra antiga?
 * (ponte direta, primary da origem/direção ou secondary ligado a um
 * dos dois reinos; tipo opcional)
 */
export function isNameInCrossingPossibilities(
  name: string | undefined | null,
  primaryKey: KingdomId,
  crossedKey: KingdomId,
  type?: 'exu' | 'pombagira'
): boolean {
  const trimmed = (name || '').trim().toLowerCase();
  if (!trimmed) return false;
  const { allCrossingEntities } = getEntitiesForKingdomCrossing(primaryKey, crossedKey);
  return allCrossingEntities.some(
    (ent) => ent.name.toLowerCase() === trimmed && (!type || ent.type === type)
  );
}

/**
 * Nome antigo da função, mantido para os lugares que já chamam:
 * hoje quer dizer "está nas possibilidades do cruzamento" (regra
 * antiga), não só na ponte direta.
 */
export function isNameInBridge(
  name: string | undefined | null,
  primaryKey: KingdomId,
  crossedKey: KingdomId,
  type?: 'exu' | 'pombagira'
): boolean {
  return isNameInCrossingPossibilities(name, primaryKey, crossedKey, type);
}

export interface ResolvedChosenEntity {
  entity: AncestralEntity | null;
  name: string;
  /** true só quando o nome veio de edição livre explicitamente marcada. */
  isFreeEdit: boolean;
  /** true quando um nome velho/fora das possibilidades foi descartado. */
  discardedStaleName: boolean;
}

/**
 * Quem responde na caída: nome escolhido só vale se estiver nas
 * possibilidades do cruzamento atual (regra antiga), ou se for edição
 * livre do Tata
 * explicitamente marcada (freeEdit). Nome velho de outro cruzamento,
 * sem a marca, é descartado e volta o sugerido das possibilidades.
 */
export function resolveChosenEntityForCast(
  cast: CastResult,
  chosenName?: string | null,
  freeEdit = false
): ResolvedChosenEntity {
  const info = getEntitiesForCast(cast);
  const targetType: 'exu' | 'pombagira' | undefined =
    cast.fallNumber === 8 ? 'exu' : cast.fallNumber === 9 ? 'pombagira' : undefined;
  const fallback =
    targetType === 'exu'
      ? info.ancestralEntities.exuAncestral
      : targetType === 'pombagira'
        ? info.ancestralEntities.pombagiraAncestral
        : cast.polarity === 'exu'
          ? info.ancestralEntities.exuAncestral
          : info.ancestralEntities.pombagiraAncestral;
  const trimmed = (chosenName || '').trim();
  if (!trimmed) {
    return { entity: fallback, name: fallback?.name || '', isFreeEdit: false, discardedStaleName: false };
  }
  const searchPool =
    targetType === 'exu'
      ? info.crossingExus
      : targetType === 'pombagira'
        ? info.crossingPombagiras
        : info.allCrossingEntities;
  const inPossibilities = searchPool.find(
    (ent) => ent.name.toLowerCase() === trimmed.toLowerCase()
  );
  if (inPossibilities) {
    return { entity: inPossibilities, name: inPossibilities.name, isFreeEdit: false, discardedStaleName: false };
  }
  if (freeEdit) {
    const catalog = ancestralEntities.find(
      (ent) =>
        ent.name.toLowerCase() === trimmed.toLowerCase() &&
        (!targetType || ent.type === targetType)
    );
    return { entity: catalog || null, name: trimmed, isFreeEdit: true, discardedStaleName: false };
  }
  return {
    entity: fallback,
    name: fallback?.name || '',
    isFreeEdit: false,
    discardedStaleName: true,
  };
}

export interface RootGuardiansInput {
  openCowries: number;
  maioral: 'positive' | 'negative';
  coinFace: 'cara' | 'coroa';
  polarity: 'exu' | 'pombagira';
  tridentDirection: number;
  ancestralExuRulingKingdomKey?: string;
  ancestralExuDirectionKey?: string;
  ancestralPombagiraRulingKingdomKey?: string;
  ancestralPombagiraDirectionKey?: string;
  customAncestralExu?: string;
  customAncestralPombagira?: string;
  customAncestralExuFreeEdit?: boolean;
  customAncestralPombagiraFreeEdit?: boolean;
}

/** Nome de edição livre vai ao cliente sempre com este rótulo. */
export function nomeComRotuloEdicaoLivre(name: string, isFreeEdit?: boolean): string {
  const trimmed = (name || '').trim();
  if (!trimmed) return trimmed;
  return isFreeEdit ? `${trimmed} (edição livre do Tata)` : trimmed;
}

export interface RootExtraCaidaInput {
  openCowries: number;
  maioral: 'positive' | 'negative';
  coinFace: 'cara' | 'coroa';
  polarity: 'exu' | 'pombagira';
  tridentDirection: number;
  chosenEntity?: string;
  chosenEntityFreeEdit?: boolean;
  entityConfirmedByTata?: boolean;
}

export interface RootGuardiansResolution {
  exu: AncestralEntity | null;
  pombagira: AncestralEntity | null;
  exuName: string;
  pombagiraName: string;
  exuSuggestedName: string;
  pombagiraSuggestedName: string;
  exuIsFreeEdit: boolean;
  pombagiraIsFreeEdit: boolean;
  /** true só quando o Tata escolheu/fixou o nome à mão (confirmado por ele). Automático das possibilidades não confirma ninguém. */
  exuConfirmedByTata: boolean;
  pombagiraConfirmedByTata: boolean;
  exuEntities: AncestralEntity[];
  pombagiraEntities: AncestralEntity[];
  exuPrimaryKey: KingdomId;
  exuCrossedKey: KingdomId;
  pombagiraPrimaryKey: KingdomId;
  pombagiraCrossedKey: KingdomId;
  exuCrossingLabel: string;
  pombagiraCrossingLabel: string;
  /** Lado que faltou no seletor veio do cruzamento da 7ª caída. */
  exuOriginFromSeventh: boolean;
  exuDirectionFromSeventh: boolean;
  pombagiraOriginFromSeventh: boolean;
  pombagiraDirectionFromSeventh: boolean;
  /** true quando Exu veio da 8ª caída extra e Pombagira veio da 9ª caída extra. */
  fromExtraCaidas?: boolean;
}

const KINGDOM_NUM_BY_KEY: Record<string, number> = {
  encruzilhada: 1,
  cruzeiro: 2,
  matas: 3,
  cemiterio: 4,
  almas: 5,
  lira: 6,
  praia: 7,
  kalunga_pequena: 4,
  kalunga_grande: 7,
};

/**
 * FONTE ÚNICA dos guardiões de raiz:
 * Quando extraCasts (8ª Caída Exu Ancestral / 9ª Caída Pombagira Ancestral)
 * são informados, cada entidade nasce diretamente da sua própria caída extra.
 * Sem extraCasts, mantém compatibilidade com os dois jogos ligados à 7ª caída.
 */
export function resolveRootGuardians(
  input: RootGuardiansInput,
  extraCasts?: {
    caida8?: RootExtraCaidaInput;
    caida9?: RootExtraCaidaInput;
  }
): RootGuardiansResolution {
  const baseCast: CastResult = {
    fallNumber: 7,
    openCowries: input.openCowries,
    maioral: input.maioral,
    coin: input.coinFace === 'cara' ? 'espiritual' : 'material',
    polarity: input.polarity,
    tridentDirection: input.tridentDirection,
  };
  const seventhOriginNum = getOriginKingdomNumber(baseCast);
  const gameInfo = (
    rulingKey: string | undefined,
    directionKey: string | undefined,
    type: 'exu' | 'pombagira'
  ): CaidaEntitiesResult => {
    const r =
      KINGDOM_NUM_BY_KEY[(rulingKey || '').toLowerCase()] || seventhOriginNum;
    const d =
      KINGDOM_NUM_BY_KEY[(directionKey || '').toLowerCase()] ||
      input.tridentDirection;
    return getEntitiesForCast({
      fallNumber: 7,
      openCowries: r,
      maioral: input.maioral,
      coin: baseCast.coin,
      polarity: type,
      tridentDirection: d,
    });
  };

  const usesExtraCaida8 = Boolean(extraCasts?.caida8);
  const usesExtraCaida9 = Boolean(extraCasts?.caida9);

  const exuInfo = extraCasts?.caida8
    ? getEntitiesForCast({
        fallNumber: 8,
        openCowries: extraCasts.caida8.openCowries,
        maioral: extraCasts.caida8.maioral,
        coin: extraCasts.caida8.coinFace === 'cara' ? 'espiritual' : 'material',
        polarity: 'exu',
        tridentDirection: extraCasts.caida8.tridentDirection,
      })
    : gameInfo(
        input.ancestralExuRulingKingdomKey,
        input.ancestralExuDirectionKey,
        'exu'
      );

  const pombagiraInfo = extraCasts?.caida9
    ? getEntitiesForCast({
        fallNumber: 9,
        openCowries: extraCasts.caida9.openCowries,
        maioral: extraCasts.caida9.maioral,
        coin: extraCasts.caida9.coinFace === 'cara' ? 'espiritual' : 'material',
        polarity: 'pombagira',
        tridentDirection: extraCasts.caida9.tridentDirection,
      })
    : gameInfo(
        input.ancestralPombagiraRulingKingdomKey,
        input.ancestralPombagiraDirectionKey,
        'pombagira'
      );

  const resolveSide = (
    customName: string | undefined,
    freeEdit: boolean | undefined,
    info: CaidaEntitiesResult,
    type: 'exu' | 'pombagira',
    fromExtra: boolean,
    explicitConfirmed?: boolean
  ): { entity: AncestralEntity | null; name: string; suggestedName: string; isFreeEdit: boolean; confirmedByTata: boolean } => {
    const suggested =
      type === 'exu' ? info.ancestralEntities.exuAncestral : info.ancestralEntities.pombagiraAncestral;
    const trimmed = (customName || '').trim();
    const shouldTreatAsConfirmed = fromExtra ? Boolean(explicitConfirmed && trimmed) : Boolean(trimmed);
    if (trimmed && shouldTreatAsConfirmed) {
      const pool = type === 'exu' ? info.crossingExus : info.crossingPombagiras;
      const inPossibilities = pool.find((ent) => ent.name.toLowerCase() === trimmed.toLowerCase());
      if (inPossibilities) {
        return { entity: inPossibilities, name: inPossibilities.name, suggestedName: suggested?.name || '', isFreeEdit: false, confirmedByTata: true };
      }
      if (freeEdit) {
        const catalog = ancestralEntities.find(
          (ent) => ent.name.toLowerCase() === trimmed.toLowerCase()
        );
        return { entity: catalog || null, name: trimmed, suggestedName: suggested?.name || '', isFreeEdit: true, confirmedByTata: true };
      }
    }
    return {
      entity: suggested,
      name:
        suggested?.name ||
        (type === 'exu'
          ? fromExtra
            ? 'Exu a confirmar na 8ª caída'
            : 'Exu a confirmar no 1º jogo'
          : fromExtra
            ? 'Pombagira a confirmar na 9ª caída'
            : 'Pombagira a confirmar no 2º jogo'),
      suggestedName: suggested?.name || '',
      isFreeEdit: false,
      confirmedByTata: false,
    };
  };

  const exuCustomName = usesExtraCaida8
    ? extraCasts!.caida8!.chosenEntity || input.customAncestralExu
    : input.customAncestralExu;
  const exuFreeEdit = usesExtraCaida8
    ? extraCasts!.caida8!.chosenEntityFreeEdit ?? input.customAncestralExuFreeEdit
    : input.customAncestralExuFreeEdit;
  const exuExplicitConfirmed = usesExtraCaida8
    ? extraCasts!.caida8!.entityConfirmedByTata ?? Boolean(input.customAncestralExu?.trim())
    : undefined;

  const pombagiraCustomName = usesExtraCaida9
    ? extraCasts!.caida9!.chosenEntity || input.customAncestralPombagira
    : input.customAncestralPombagira;
  const pombagiraFreeEdit = usesExtraCaida9
    ? extraCasts!.caida9!.chosenEntityFreeEdit ?? input.customAncestralPombagiraFreeEdit
    : input.customAncestralPombagiraFreeEdit;
  const pombagiraExplicitConfirmed = usesExtraCaida9
    ? extraCasts!.caida9!.entityConfirmedByTata ?? Boolean(input.customAncestralPombagira?.trim())
    : undefined;

  const exu = resolveSide(
    exuCustomName,
    exuFreeEdit,
    exuInfo,
    'exu',
    usesExtraCaida8,
    exuExplicitConfirmed
  );
  const pombagira = resolveSide(
    pombagiraCustomName,
    pombagiraFreeEdit,
    pombagiraInfo,
    'pombagira',
    usesExtraCaida9,
    pombagiraExplicitConfirmed
  );

  return {
    exu: exu.entity,
    pombagira: pombagira.entity,
    exuName: exu.name,
    pombagiraName: pombagira.name,
    exuSuggestedName: exu.suggestedName,
    pombagiraSuggestedName: pombagira.suggestedName,
    exuIsFreeEdit: exu.isFreeEdit,
    pombagiraIsFreeEdit: pombagira.isFreeEdit,
    exuConfirmedByTata: exu.confirmedByTata,
    pombagiraConfirmedByTata: pombagira.confirmedByTata,
    exuEntities: exuInfo.crossingExus,
    pombagiraEntities: pombagiraInfo.crossingPombagiras,
    exuPrimaryKey: exuInfo.primaryKingdomKey,
    exuCrossedKey: exuInfo.crossedKingdomKey,
    pombagiraPrimaryKey: pombagiraInfo.primaryKingdomKey,
    pombagiraCrossedKey: pombagiraInfo.crossedKingdomKey,
    exuCrossingLabel: `${exuInfo.primaryKingdomName} × ${exuInfo.crossedKingdomName}`,
    pombagiraCrossingLabel: `${pombagiraInfo.primaryKingdomName} × ${pombagiraInfo.crossedKingdomName}`,
    exuOriginFromSeventh: usesExtraCaida8 ? false : !KINGDOM_NUM_BY_KEY[(input.ancestralExuRulingKingdomKey || '').toLowerCase()],
    exuDirectionFromSeventh: usesExtraCaida8 ? false : !KINGDOM_NUM_BY_KEY[(input.ancestralExuDirectionKey || '').toLowerCase()],
    pombagiraOriginFromSeventh: usesExtraCaida9 ? false : !KINGDOM_NUM_BY_KEY[(input.ancestralPombagiraRulingKingdomKey || '').toLowerCase()],
    pombagiraDirectionFromSeventh: usesExtraCaida9 ? false : !KINGDOM_NUM_BY_KEY[(input.ancestralPombagiraDirectionKey || '').toLowerCase()],
    fromExtraCaidas: usesExtraCaida8 || usesExtraCaida9,
  };
}

/**
 * Leitura profunda de uma caída, montada só com dados reais do site:
 * definição da caída, itens do reino de origem e do reino de direção
 * naquela caída (oracleCaidas7), fundamento, domínios, listas de lado
 * aberto/fechado, povos e territórios dos dois reinos (kingdoms.ts),
 * tratado do cruzamento (kingdomCombinations28), Maioral, moeda e
 * pontes diretas do cruzamento. Cada bloco tem corpo próprio e nenhum
 * bloco repete frase de outro: situação mostra o fato, jeito mostra
 * como a pessoa age nisso, tendência mostra para onde anda, os dois
 * lados da previsão mostram a consequência de cada conduta, orientação
 * diz o passo concreto e o fundamento explica os dois reinos por
 * dentro, o cruzamento, a moeda e o Maioral.
 *
 * Sem receita: nada de padê, banho, erva, oferenda ou ato litúrgico na
 * leitura do cliente. Prescrição ao cliente, quando o Maioral fecha,
 * é só "trabalho de limpeza", feito pelo Tata.
 */
export type CaidaBlocoDestaque =
  | 'normal'
  | 'maioral'
  | 'visao'
  | 'previsao-bom'
  | 'previsao-ruim'
  | 'fazer'
  | 'nao-fazer'
  | 'trabalho'
  | 'fundamento';

export interface CaidaBloco {
  titulo: string;
  texto: string;
  destaque: CaidaBlocoDestaque;
}

/**
 * Leitura de uma caída em blocos com títulos próprios do tema.
 * Jeito/energia da pessoa é assunto só da 1ª caída; nas outras, cada
 * bloco fala da sua área. O Maioral +/− é o eixo central de cada
 * caída, com consequência prática nomeada. Tela e texto usam estes
 * mesmos blocos, na mesma ordem e com os mesmos títulos.
 */
export interface CaidaReading {
  fallNumber: number;
  title: string;
  theme: string;
  originName: string;
  directionName: string;
  maioralLabel: string;
  coinLabel: string;
  isPositive: boolean;
  blocos: CaidaBloco[];
  /** As 7 perguntas clássicas do tema, respondidas por este cast. */
  perguntasClassicas: { pergunta: string; resposta: string }[];
  /** Entidades possíveis por proximidade, compactas. */
  entidadesPossiveis: string;
  fundamento: string;
}

/**
 * Texto da fonte já vem limpo na origem (kingdoms.ts, entities.ts,
 * oracle.ts). Aqui só se normaliza espaço e pontuação final: nenhuma
 * frase é mascarada nem apagada na exibição, e a voz aprovada das
 * entidades (oracleVoice) passa inteira.
 */
export function limparTextoDeLeitura(texto: string): string {
  if (!texto) return '';
  const limpo = texto.replace(/\s+/g, ' ').trim();
  if (!limpo) return '';
  return /[.!?…]["”']?$/.test(limpo) ? limpo : `${limpo}.`;
}

function itemBruto(
  items: { key: string; value: string }[] | undefined,
  chaves: string[]
): string {
  if (!items) return '';
  for (const chave of chaves) {
    const found = items.find((i) => i.key.trim().toLowerCase() === chave.toLowerCase());
    if (found) return limparTextoDeLeitura(found.value);
  }
  return '';
}

function minusculaInicial(texto: string): string {
  return texto ? texto.charAt(0).toLowerCase() + texto.slice(1) : texto;
}

function semPontoFinal(texto: string): string {
  return texto.replace(/[.!?]+$/, '').trim();
}

/** Quebra em frases sem perder nenhuma palavra. */
function frasesDe(texto: string): string[] {
  return (texto || '')
    .split(/(?<=[.!?])\s+/)
    .map((f) => f.trim())
    .filter(Boolean)
    .map((f) => (/[.!?]$/.test(f) ? f : `${f}.`));
}

/** Escolhe itens distintos de uma lista, girando pelo cruzamento. */
function girar(lista: string[], seed: number, quantos: number): string[] {
  if (!lista.length) return [];
  const saida: string[] = [];
  for (let i = 0; i < Math.min(quantos, lista.length); i++) {
    saida.push(lista[(seed + i * 2) % lista.length]);
  }
  return [...new Set(saida)];
}

function listarItens(itens: string[]): string {
  const limpos = itens.map((i) => minusculaInicial(semPontoFinal(i))).filter(Boolean);
  if (limpos.length <= 1) return limpos[0] || '';
  return `${limpos.slice(0, -1).join('; ')}; e ${limpos[limpos.length - 1]}`;
}

/** Palavra que liga o povo de um reino ao reino do outro lado. */
const POVO_PALAVRA: Record<KingdomId, string[]> = {
  encruzilhada: ['Encruzilhada'],
  cruzeiro: ['Cruzeiro'],
  matas: ['Mata', 'Árvore', 'Campina', 'Serra', 'Mina', 'Montanha', 'Parque'],
  cemiterio: ['Kalunga Pequena', 'Porteira', 'Tumba', 'Forno', 'Caveira', 'Mironga'],
  almas: ['Almas', 'Lomba', 'Velório', 'Hospital'],
  lira: ['Lira', 'Inferno', 'Cabaré', 'Malandro', 'Oriente', 'Ouro', 'Praça', 'Comércio'],
  praia: ['Praia', 'Kalunga Grande', 'Rio', 'Cachoeira', 'Pedra', 'Marinheiro', 'Lodo', 'Mar', 'Vento'],
};

interface TemaCaida {
  fazerAberto: string[];
  fazerFechado: string[];
  naoFazer: string[];
  trabalhoMotivo: string;
  resultadoAberto: string;
  resultadoFechado: string;
}

const TEMA_CAIDA: Record<number, TemaCaida> = {
  1: {
    fazerAberto: [
      'Sustente a clareza de cabeça e decida sem voltar atrás',
      'Feche um rumo só, ponha prazo e cumpra o combinado na data',
      'Fale pouco e entregue o prometido: nome firme vale mais que discurso',
    ],
    fazerFechado: [
      'Segure a decisão grande até a cabeça clarear',
      'Anote o que está pendente, escolha uma coisa só e conclua',
      'Corrija promessa quebrada com atitude, não com outra promessa',
    ],
    naoFazer: [
      'Não decida de cabeça quente',
      'Não prometa o que não vai cumprir',
      'Não abra frente nova enquanto a atual estiver pela metade',
    ],
    trabalhoMotivo:
      'a trava está na cabeça e na guarda da coroa, e decisão tomada com esse peso sai errada e custa caro nas outras áreas',
    resultadoAberto:
      'Decisão firme vira nome respeitado, acordo fechado e cabeça livre para o próximo passo, sem retrabalho de promessa quebrada.',
    resultadoFechado:
      'Nome de quem promete e não entrega fecha porta no trabalho, esfria relação e faz dinheiro escapar em retrabalho.',
  },
  2: {
    fazerAberto: [
      'Sustente a relação com presença e acordo claro entre os dois',
      'Fale o que quer construir e cobre atitude, não promessa',
      'Cuide da rotina dos dois: tempo junto, palavra cumprida e respeito',
    ],
    fazerFechado: [
      'Segure a cobrança e não force resposta do outro agora',
      'Corrija a sua parte primeiro: presença, verdade e limite',
      'Acerte o fato concreto que pesa — rotina, fidelidade ou dinheiro dividido',
    ],
    naoFazer: [
      'Não cobre do outro o que o jogo não deu',
      'Não insista onde o outro não quer',
      'Não volte por saudade para relação que já mostrou que não sustenta',
    ],
    trabalhoMotivo:
      'mágoa e peso sobre o casal travam conversa e desejo, e cobrar definição com esse peso só gera briga e afastamento',
    resultadoAberto:
      'A relação ganha base: desejo com acordo e rotina dos dois funcionando sem cobrança toda semana.',
    resultadoFechado:
      'O desgaste vira distância, a distância vira separação ou traição, e o sentimento sozinho não segura mais nada.',
  },
  3: {
    fazerAberto: [
      'Feche o acordo que está aberto e cobre preço certo sem vergonha',
      'Receba e guarde parte de tudo que entrar, antes de gastar',
      'Leia a condição por escrito e acompanhe prazo e pagamento até o fim',
    ],
    fazerFechado: [
      'Segure gasto e compromisso novo até fechar a perda',
      'Pague a conta vencida, renegocie a dívida e corte o que só dá prejuízo',
      'Cobre quem deve com prazo fechado e pare de trabalhar para quem não paga',
    ],
    naoFazer: [
      'Não gaste por conta do dinheiro que ainda não entrou',
      'Não empreste nome nem assine sem ler o acordo inteiro',
      'Não aceite intermediário que só come a margem e não entrega nada',
    ],
    trabalhoMotivo:
      'caminho de dinheiro travado por demanda ou inveja faz esforço não virar renda, e a limpeza vem junto de fechar a perda no caixa',
    resultadoAberto:
      'Renda firmando, reserva guardada e nome na rua trazendo cliente que paga, sem depender de sorte.',
    resultadoFechado:
      'A dívida cresce, a conta vence, o cliente some e o esforço continua sem virar dinheiro na mão.',
  },
  4: {
    fazerAberto: [
      'Sustente o cuidado com o corpo e o ritmo que está funcionando',
      'Mantenha sono, comida e horário certos, sem exagerar na noite',
      'Siga exame e tratamento até o fim, mesmo se sentindo melhor',
    ],
    fazerFechado: [
      'Pare de exigir do corpo o que ele não está entregando',
      'Descanse, faça exame e trate o sintoma com médico',
      'Corte o excesso que está comendo sua força: noite, trabalho ou preocupação sem pausa',
    ],
    naoFazer: [
      'Não ignore sintoma que persiste',
      'Não troque descanso por compromisso com os outros',
      'Não abandone tratamento no meio porque melhorou um pouco',
    ],
    trabalhoMotivo:
      'peso espiritual sobre o corpo come força e sono, e a limpeza vem junto do cuidado médico',
    resultadoAberto:
      'Rotina volta a caber no corpo: trabalho, casa e descanso sem tombar a cada esforço.',
    resultadoFechado:
      'Sintoma adiado vira tratamento maior, conta de remédio e dias parados à força.',
  },
  5: {
    fazerAberto: [
      'Sustente a guarda, mantenha sigilo e não exponha plano',
      'Guarde prova, papel e conversa importante por escrito',
      'Proteja nome e dinheiro: quem não precisa saber, não sabe',
    ],
    fazerFechado: [
      'Não entre em disputa agora: proteja-se e junte prova primeiro',
      'Corte acesso de quem já provou deslealdade',
      'Cumpra lei e prazo com rigor para não dar brecha ao inimigo',
    ],
    naoFazer: [
      'Não conte plano para quem não precisa saber',
      'Não responda provocação na hora, de cabeça quente',
      'Não confie em quem já traiu uma vez esperando lealdade nova',
    ],
    trabalhoMotivo:
      'demanda e inveja acumuladas abrem brecha na guarda, e disputar exposto assim só entrega vitória ao inimigo',
    resultadoAberto:
      'Nome limpo na rua, cliente e dinheiro protegidos e inimigo sem acesso à sua casa, ao seu plano e ao seu bolso.',
    resultadoFechado:
      'Inimigo ganha acesso, processo e cobrança apertam e cada resposta de cabeça quente vira prova contra você.',
  },
  6: {
    fazerAberto: [
      'Siga o rumo que abriu, com passo concreto e prazo',
      'Feche o compromisso que sustenta os próximos anos, lendo cada condição',
      'Guarde reserva para a travessia não te pegar descoberto',
    ],
    fazerFechado: [
      'Segure o passo novo e corrija a rota antes de avançar',
      'Confira a condição real de contrato, mudança e parceria antes de assumir',
      'Encerre o que ficou pendente no tempo velho antes de abrir o novo',
    ],
    naoFazer: [
      'Não mude de rumo por ansiedade ou por conversa dos outros',
      'Não assuma compromisso sem conferir a condição real',
      'Não largue no meio a travessia que já começou',
    ],
    trabalhoMotivo:
      'caminho travado por demanda ou cobrança antiga faz passo grande sair errado, e a limpeza vem antes da mudança de rumo',
    resultadoAberto:
      'Casa, trabalho e compromisso firmam no lugar novo e a vida para de voltar ao ponto de partida.',
    resultadoFechado:
      'Anos andando em círculo, compromisso errado amarrando a vida e preço alto para desfazer o que foi assinado no escuro.',
  },
  7: {
    fazerAberto: [
      'Honre a linhagem e sustente a coroa sem repetir a dor de quem veio antes',
      'Firme casa, sustento e nome com o que a raiz te entregou de força',
      'Confirme quem são os ancestrais jogando de novo: 1º jogo o Exu, 2º jogo a Pombagira',
    ],
    fazerFechado: [
      'Cuide da raiz primeiro: reconheça a pendência da família e pare de repetir o padrão',
      'Acerte o que ficou aberto com os mortos e com os vivos da família',
      'Confirme quem são os ancestrais jogando de novo antes de cobrar resposta da coroa',
    ],
    naoFazer: [
      'Não cobre resposta da coroa enquanto a pendência da família estiver aberta',
      'Não repita o padrão antigo chamando de destino',
      'Não crave nome de ancestral sem confirmar jogando',
    ],
    trabalhoMotivo:
      'pendência da linhagem pesa sobre a coroa e repete a mesma queda na vida de hoje, e a limpeza vem junto do acerto com a família',
    resultadoAberto:
      'Nome da família volta a ser dito com respeito e o descendente colhe sem pagar a conta dos antigos.',
    resultadoFechado:
      'Filho e neto herdam a mesma briga, a mesma dívida e o mesmo silêncio se ninguém acertar agora.',
  },
  8: {
    fazerAberto: [
      'Confirme o Exu na lista de possibilidades desta 8ª caída e mantenha a palavra cumprida',
      'Firme a guarda com respeito ao Reino onde o Exu respondeu, sem exagero nem promessa vazia',
      'Sustente a postura firme na rua, no trabalho e na defesa dos seus',
    ],
    fazerFechado: [
      'Antes de pedir avanço grande ao Exu, faça a limpeza e corrija a pendência que ele cobrou',
      'Confirme entre os Exus possíveis deste cruzamento qual deles está à frente e exige acerto',
      'Pare de prometer sem entregar e limpe a casa e a cabeça antes de cobrar abertura',
    ],
    naoFazer: [
      'Não chame Exu para cobrir acordo desonesto ou promessa que você não pretende cumprir',
      'Não misture o fundamento deste Exu com receita genérica fora do Reino em que ele respondeu',
      'Não deixe a firmeza para depois quando a mesa já mostrou cobrança na porta',
    ],
    trabalhoMotivo:
      'o Exu ancestral que acompanha acusa trava na porta ou falta de firmeza na coroa, pedindo limpeza feita pelo Tata antes de abrir frente',
    resultadoAberto:
      'Exu firmado caminha na frente, abre estrada limpa na rua e fecha brecha contra demanda e falsidade.',
    resultadoFechado:
      'Sem acerto nem firmeza, a porta fica pesada, a disputa cansa e a própria palavra perde força diante de quem tenta atravessar.',
  },
  9: {
    fazerAberto: [
      'Confirme a Pombagira na lista de possibilidades desta 9ª caída e sustente respeito próprio',
      'Preserve o sigilo sobre planos, dinheiro e vida íntima, escolhendo bem quem entra',
      'Zele pela própria palavra e firme a guarda desta Pombagira no fundamento do Reino dela',
    ],
    fazerFechado: [
      'Corte ilusão, conversa atravessada e vínculo que drena sua força antes de pedir abertura',
      'Confirme entre as Pombagiras possíveis deste cruzamento qual delas está à frente da coroa',
      'Faça a limpeza indicada pelo Tata para tirar olho grande, inveja e mágoa grudada',
    ],
    naoFazer: [
      'Não aceite migalha afetiva nem acordo escondido para não ficar só',
      'Não exponha sua intimidade nem conquistas para quem já mostrou inveja',
      'Não ignore o aviso da Pombagira sobre falsidade por carência ou vaidade',
    ],
    trabalhoMotivo:
      'a Pombagira ancestral aponta inveja, ilusão ou desgaste afetivo pesando sobre o magnetismo e exige limpeza feita pelo Tata',
    resultadoAberto:
      'Pombagira firmada levanta o brilho pessoal, afasta falsidade na hora e sustenta escolhas afetivas e materiais maduras.',
    resultadoFechado:
      'Sem corte nem postura, o desgaste afetivo e o olho grande voltam a drenar autoestima, calma e dinheiro.',
  },
};

/** Consequência prática nomeada do Maioral, por tema. Eixo de cada caída. */
const MAIORAL_CONSEQUENCIA: Record<number, { aberto: string; fechado: string }> = {
  1: {
    aberto: 'Na prática: decisão tomada e sustentada, palavra com peso e cabeça livre para o próximo passo.',
    fechado: 'Na prática: decisão adiada ou tomada errada cobra em dinheiro, amor e trabalho ao mesmo tempo.',
  },
  2: {
    aberto: 'Na prática: a conversa destrava, o acordo firma e os dois andam juntos no lugar novo da relação.',
    fechado: 'Na prática: insistir do mesmo jeito aprofunda mágoa e distância, e o sentimento sozinho não segura a relação.',
  },
  3: {
    aberto: 'Na prática: emprego firma, cliente paga, aumento ou contrato anda e sobra dinheiro para guardar.',
    fechado: 'Na prática: passo novo sem fechar a perda aumenta dívida e prejuízo; primeiro estanca, depois ganha.',
  },
  4: {
    aberto: 'Na prática: a força volta, o sono firma e o corpo aguenta a rotina sem tombar.',
    fechado: 'Na prática: forçar o ritmo derruba a pessoa; cansaço ignorado vira doença e tratamento maior.',
  },
  5: {
    aberto: 'Na prática: inimigo sem brecha, nome protegido e disputa vencida com prova e cabeça fria.',
    fechado: 'Na prática: disputar exposto entrega a vitória ao inimigo — boato vira perda de cliente, de nome e de dinheiro.',
  },
  6: {
    aberto: 'Na prática: rumo andando, compromisso cumprido e vida firmando no lugar novo.',
    fechado: 'Na prática: avançar agora é assinar no escuro e pagar caro para desfazer depois.',
  },
  7: {
    aberto: 'Na prática: o padrão antigo para de se repetir, casa e sustento firmam e a coroa fica sustentada.',
    fechado: 'Na prática: a pendência da família repete a mesma queda no amor e no dinheiro até ser acertada.',
  },
  8: {
    aberto: 'Na prática: o Exu Ancestral confirmado sustenta o passo na rua, protege os acordos e mantém o caminho destravado.',
    fechado: 'Na prática: o Exu Ancestral cobra limpeza e palavra cumprida antes de responder com abertura plena.',
  },
  9: {
    aberto: 'Na prática: a Pombagira Ancestral confirmada guarda o magnetismo, corta falsidade e sustenta escolhas maduras.',
    fechado: 'Na prática: a Pombagira Ancestral cobra limpeza de olho grande e fim de ilusão antes de firmar novo vínculo ou brilho.',
  },
};

/** Onde a moeda faz a previsão andar, por tema e pelo Maioral.
 * Aberto sustenta o que abriu; fechado cobra limpeza/correção.
 * Moeda nunca contradiz o Maioral: nada de limpeza urgente em
 * caída aberta nem de sustentação em caída fechada. */
const MOEDA_CONSEQUENCIA: Record<
  number,
  { caraAberto: string; caraFechado: string; coroaAberto: string; coroaFechado: string }
> = {
  1: {
    caraAberto: 'Moeda espiritual (Cara): guarda acordada sustenta a cabeça firme; sonho e intuição continuam avisando antes do fato.',
    caraFechado: 'Moeda espiritual (Cara): a virada começa na guarda e na cabeça limpa; sem limpeza, a decisão volta a embaralhar.',
    coroaAberto: 'Moeda material (Coroa): a virada se prova no fato — promessa cumprida, prazo fechado e palavra sustentada na rua.',
    coroaFechado: 'Moeda material (Coroa): promessa quebrada e prazo furado são o fato que derruba a cabeça; acerta-se cumprindo o combinado na data.',
  },
  2: {
    caraAberto: 'Moeda espiritual (Cara): guarda do casal firme sustenta desejo e acordo; conversa franca mantém o caminho do amor andando.',
    caraFechado: 'Moeda espiritual (Cara): antes de cobrar definição, limpa o peso sobre o casal; conversa com demanda em cima só gera briga.',
    coroaAberto: 'Moeda material (Coroa): o que decide é o acordo concreto — rotina, fidelidade, dinheiro dividido e presença dos dois.',
    coroaFechado: 'Moeda material (Coroa): rotina, fidelidade e dinheiro dividido sem acerto são o fato que está fechando o amor; acerta-se no concreto, não na promessa.',
  },
  3: {
    caraAberto: 'Moeda espiritual (Cara): caminho de dinheiro aberto se sustenta com guarda firme e nome circulando limpo na rua.',
    caraFechado: 'Moeda espiritual (Cara): caminho de dinheiro se abre com limpeza junto de fechar a perda; esforço sem limpar continua não virando renda.',
    coroaAberto: 'Moeda material (Coroa): papel lido, preço certo e cobrança feita fazem o dinheiro entrar e ficar na mão.',
    coroaFechado: 'Moeda material (Coroa): gasto sem corte, papel sem ler e cobrança sem fazer são o fato que come o ganho; fecha-se a perda antes de ganhar de novo.',
  },
  4: {
    caraAberto: 'Moeda espiritual (Cara): guarda do corpo firme sustenta o tratamento; manutenção de guarda mantém o peso longe do corpo.',
    caraFechado: 'Moeda espiritual (Cara): limpeza junto do médico; peso no corpo não se trata só com remédio nem só com reza.',
    coroaAberto: 'Moeda material (Coroa): sono, comida, exame e tratamento seguido decidem a melhora.',
    coroaFechado: 'Moeda material (Coroa): sono quebrado, exame adiado e sintoma ignorado são o costume que adoece; corrige-se com cuidado concreto e médico.',
  },
  5: {
    caraAberto: 'Moeda espiritual (Cara): guarda de pé faz a demanda bater e voltar; sigilo e limite fechado mantêm o inimigo sem brecha.',
    caraFechado: 'Moeda espiritual (Cara): corte de demanda antes de qualquer revide; brigar com a guarda baixa só expõe.',
    coroaAberto: 'Moeda material (Coroa): prova guardada, papel em ordem e prazo cumprido decidem a disputa.',
    coroaFechado: 'Moeda material (Coroa): papel faltando, prazo correndo e plano exposto são a brecha concreta do inimigo; junta-se prova antes de disputar.',
  },
  6: {
    caraAberto: 'Moeda espiritual (Cara): guarda da estrada sustenta o rumo aberto; passo dado com palavra cumprida firma o destino novo.',
    caraFechado: 'Moeda espiritual (Cara): limpeza antes do passo grande; caminho travado por demanda faz a mudança sair errada.',
    coroaAberto: 'Moeda material (Coroa): condição real de contrato, mudança e parceria conferida antes de assinar decide o rumo.',
    coroaFechado: 'Moeda material (Coroa): contrato, mudança ou parceria sem condição conferida é o fato que trava o rumo; confere-se antes de assinar.',
  },
  7: {
    caraAberto: 'Moeda espiritual (Cara): linhagem sustentando a coroa se honra com nome lembrado, pendência acertada e padrão antigo não repetido.',
    caraFechado: 'Moeda espiritual (Cara): acerto com os mortos e com a promessa antiga destrava a coroa.',
    coroaAberto: 'Moeda material (Coroa): bem, dívida, nome e casa da família acertados no papel e na prática firmam a raiz.',
    coroaFechado: 'Moeda material (Coroa): bem, dívida, nome e casa da família sem acerto no papel são a pendência concreta que pesa na raiz.',
  },
  8: {
    caraAberto: 'Moeda espiritual (Cara): o Exu Ancestral acompanha na guarda direta, avisa em sonho e segura a estrada contra demanda.',
    caraFechado: 'Moeda espiritual (Cara): limpeza na porteira e firmeza de coroa recolocam o Exu na frente antes de novos embates.',
    coroaAberto: 'Moeda material (Coroa): o Exu confirma a força na prática — negócio destravado, palavra respeitada e postura firme.',
    coroaFechado: 'Moeda material (Coroa): promessa solta e falta de disciplina prática enfraquecem a aliança com o Exu na vida concreta.',
  },
  9: {
    caraAberto: 'Moeda espiritual (Cara): a Pombagira Ancestral guarda a intuição, corta olho grande na raiz e protege o campo afetivo.',
    caraFechado: 'Moeda espiritual (Cara): limpeza de inveja e corte de encanto devolvem lucidez e tranquilidade à guarda da Pombagira.',
    coroaAberto: 'Moeda material (Coroa): a Pombagira confirma na postura — valor próprio sustentado, escolha madura e dinheiro protegido.',
    coroaFechado: 'Moeda material (Coroa): exposição excessiva, apego e acordo desequilibrado são o fato concreto que a Pombagira manda encerrar.',
  },
};

/** Amor: com alguém, sem ninguém ou presa — pelo reino e pelo Maioral. */
const AMOR_ESTADO: Record<KingdomId, { aberto: string; fechado: string }> = {
  encruzilhada: {
    aberto:
      'Se está com alguém, os dois estão numa escolha que precisa ser falada: assumir o rumo ou soltar. Se está sem ninguém, gente nova pode chegar por encontro e conversa, sem precisar forçar.',
    fechado:
      'Com alguém ou sem ninguém, a pessoa está presa na dúvida: nem assume, nem solta, nem abre espaço para gente nova entrar direito.',
  },
  cruzeiro: {
    aberto:
      'Se está com alguém, a relação muda de lugar: assume, mora junto e reconcilia de verdade. Se está sem ninguém, o tempo de suspensão está acabando e a pessoa volta a se abrir.',
    fechado:
      'A pessoa está presa no meio: relação que nem termina nem avança, ou coração ainda preso em ligação que não foi encerrada.',
  },
  matas: {
    aberto:
      'Se está com alguém, é relação de raiz e lealdade, construída devagar. Se está sem ninguém, não é solidão vazia: é tempo de firmar a própria base antes de abrir a porta.',
    fechado:
      'Presa em ciúme, segredo ou silêncio: com alguém, sufoca; sem ninguém, se fecha e não deixa ninguém chegar perto.',
  },
  cemiterio: {
    aberto:
      'Se está com alguém, o jeito velho da relação morre e nasce acordo limpo sobre base honesta. Se está sem ninguém, a limpeza do passado abre espaço de verdade para gente nova.',
    fechado:
      'Presa a relação que já acabou ou a ex que só existe na cabeça: o corpo está livre, a vida amorosa não.',
  },
  almas: {
    aberto:
      'Se está com alguém, a história dos dois sustenta: lealdade e mágoa antiga sendo acertada. Se está sem ninguém, o coração está se acertando com o passado para não repetir a mesma escolha.',
    fechado:
      'Presa a mágoa antiga, a ex ou ao jeito de amar aprendido em casa: escolhe sempre o mesmo tipo e colhe a mesma dor.',
  },
  lira: {
    aberto:
      'Se está com alguém, desejo e acordo andam juntos, sem ninguém se diminuindo para ser amado. Se está sem ninguém, a pessoa está visível e desejada: gente chega, e ela escolhe.',
    fechado:
      'Presa em relação de aparência, só cama ou só interesse — ou sem ninguém, procurando aplauso e aceitando migalha para não ficar só.',
  },
  praia: {
    aberto:
      'Se está com alguém, a relação se renova: viagem, aproximação de quem estava longe, mágoa lavada. Se está sem ninguém, gente de longe ou de fora do círculo pode chegar.',
    fechado:
      'Presa em saudade de quem está longe, em promessa que nunca chega ou em sentimento que sobe e desce sem virar compromisso.',
  },
};

/** Amor: mentira, ilusão e traição, decididos pelo reino e pelo Maioral. */
const AMOR_MENTIRA: Record<KingdomId, { aberto: string; fechado: string }> = {
  encruzilhada: {
    aberto:
      'Não aparece traição consumada. O risco é conversa escondida e promessa contraditória virando veneno: falado de frente, destrava.',
    fechado:
      'Tem palavra que não bate e terceira pessoa metida na escolha do casal — amante, ex ou gente de fora opinando. Ilusão aqui é achar que a dúvida se resolve sozinha.',
  },
  cruzeiro: {
    aberto:
      'Não é mentira que manda: é prova e mudança de lugar. O que estava escondido aparece na travessia e pode ser acertado.',
    fechado:
      'A mentira mora na ligação anterior não encerrada e na promessa antiga cobrando: um dos dois ainda deve verdade sobre o passado.',
  },
  matas: {
    aberto:
      'Não tem traição no jogo: tem lealdade de instinto. O cuidado é não transformar proteção em ciúme.',
    fechado:
      'Tem segredo guardado e ciúme sufocando. Se há traição, ela nasce escondida no silêncio de um dos dois — e o segredo já está apodrecendo a confiança.',
  },
  cemiterio: {
    aberto:
      'A ilusão está morrendo: a pessoa enxerga a relação como ela é, sem enfeite. Verdade seca agora vale mais que promessa bonita.',
    fechado:
      'A maior mentira é fingir que a relação ainda vive. Frieza, desgaste e traição como sintoma aparecem quando ninguém enterra o que acabou.',
  },
  almas: {
    aberto:
      'Não é traição de hoje: é mágoa antiga pedindo acerto. Falado e limpo, o passado para de governar a cama e a conversa.',
    fechado:
      'O passado está sentado na mesa do casal: ex não encerrado, comparação e cobrança de conta que não é dessa relação. Ilusão é cobrar do outro o que outro fez.',
  },
  lira: {
    aberto:
      'Desejo com acordo claro: não aparece traição. O risco é só vaidade — querer ser visto mais do que querer estar junto.',
    fechado:
      'Tem infidelidade ou relação só por interesse no jogo: palavra bonita sem entrega, desejo dividido e acordo que um dos dois não respeita.',
  },
  praia: {
    aberto:
      'Não aparece mentira firme: aparece distância e saudade, que se resolvem com presença combinada e cumprida.',
    fechado:
      'Promessa de longe que nunca chega é a mentira deste jogo: saudade sem atitude, ciúme de quem está ausente e futuro sempre adiado.',
  },
};

/** Dinheiro: onde trava, falsidade e dívida — pelo reino e pelo Maioral. */
const DINHEIRO_TRAVA: Record<KingdomId, { aberto: string; fechado: string }> = {
  encruzilhada: {
    aberto:
      'Falsidade aqui é intermediário que come a margem e não entrega nada; cortado ele, o ganho aparece. Dívida não manda: conta vencida se acerta com o que entra, guardando parte antes de gastar.',
    fechado:
      'Falsidade: intermediário desleal e sócio de palavra bonita comendo a margem. A dívida cresce em conta vencida e juro porque o ganho se espalha e nenhum caminho paga o que promete. Emprego e aumento travam na mesma indecisão: proposta boa passa enquanto a pessoa compara sem fechar.',
  },
  cruzeiro: {
    aberto:
      'A trava era papel, prova e autorização — e está vencendo. Falsidade é quem tenta barrar a subida por inveja; papel em ordem desarma.',
    fechado:
      'Trava em papelada retida, pagamento esperando assinatura e disputa de território no serviço. A pessoa carrega o peso e não recebe o lugar nem o dinheiro devido.',
  },
  matas: {
    aberto:
      'Não trava por falta de sustento: o ganho cresce devagar e firme. O risco é mostrar a fonte de renda para olho que quer tomar o chão.',
    fechado:
      'Trava em trabalho pesado em chão que come o lucro, material parado e demanda escondida contra o sustento. Dívida aqui é colheita cobrada antes da estação.',
  },
  cemiterio: {
    aberto:
      'A trava está sendo cortada: prejuízo encerrado, dívida renegociada, conta em ordem. O que apodrecia o caixa está saindo.',
    fechado:
      'Trava em estrutura morta mantida por medo de encerrar: prejuízo repetido, dívida crescendo e esforço pagando manutenção do que já acabou.',
  },
  almas: {
    aberto:
      'A trava antiga está soltando: herança, processo ou cliente de outro tempo destravando. O saber da família vira renda.',
    fechado:
      'Trava em dívida antiga, partilha disputada e repetição do jeito da família de perder. Falsidade aqui é parente manobrando papel e herança.',
  },
  lira: {
    aberto:
      'Não trava por falta de cliente: venda e nome girando. O risco é gastar para aparecer e transformar ganho em dívida de imagem.',
    fechado:
      'Trava em gasto por aparência, aposta arriscada e acordo pouco claro. Falsidade é sócio ou cliente que promete, usa o nome e não paga.',
  },
  praia: {
    aberto:
      'O dinheiro gira e vem de longe: outra praça, gente de fora, venda à distância. O risco é não guardar reserva na maré cheia.',
    fechado:
      'Trava em contrato incerto e dinheiro que entra e sai sem ficar: maré cheia sem reserva vira vazante com dívida.',
  },
};

/** Títulos próprios de cada caída. Nada de molde igual nas sete. */
function titulosDaCaida(fallNumber: number, isPositive: boolean) {
  const maioral = (aberto: string, fechado: string) =>
    isPositive ? `Maioral aberto (+): ${aberto}` : `Maioral fechado (−): ${fechado}`;
  switch (fallNumber) {
    case 1:
      return {
        abertura: 'Quem é essa pessoa',
        situacao: 'Como ela está agora',
        maioral: maioral('a força que responde nela', 'o peso que responde nela'),
        ancestrais: 'O que os ancestrais falam dela',
        previsao: 'Previsão: o que o jogo vê chegando',
        bom: isPositive ? 'Se sustentar esse jeito' : 'Se corrigir o jeito, o que abre',
        ruim: isPositive ? 'Se largar e voltar ao padrão antigo' : 'Se não corrigir, o que pesa',
        naoFazer: 'O que não fazer com essa cabeça',
      };
    case 2:
      return {
        abertura: 'Como está a vida amorosa',
        situacao: 'Mentira, ilusão e traição: o que o jogo mostra',
        maioral: maioral('caminho do amor aberto', 'caminho do amor fechado'),
        ancestrais: 'O que os ancestrais falam no amor',
        previsao: 'Previsão no amor: o que tende a acontecer',
        bom: isPositive ? 'Se sustentar o acordo dos dois' : 'Se corrigir, o que abre no amor',
        ruim: isPositive ? 'Se largar o acordo, o que pesa' : 'Se não corrigir, o que pesa no amor',
        naoFazer: 'O que não fazer no amor',
      };
    case 3:
      return {
        abertura: 'Como está trabalho e dinheiro',
        situacao: 'Onde trava: falsidade, dívida e o que come o ganho',
        maioral: maioral('porta de ganho aberta', 'porta de ganho travada'),
        ancestrais: '',
        previsao: 'Previsão do dinheiro: o que tende a acontecer',
        bom: isPositive ? 'Se sustentar o ganho, o que firma' : 'Se corrigir, o que abre no dinheiro',
        ruim: isPositive ? 'Se largar a disciplina, o que pesa' : 'Se não corrigir, o que pesa no bolso',
        naoFazer: 'O que não fazer com o dinheiro',
      };
    case 4:
      return {
        abertura: 'Como está o corpo',
        situacao: 'Onde o peso mora: guarda do corpo ou costume que adoece',
        maioral: maioral('guarda firme e corpo respondendo', 'corpo cobrando e guarda baixa'),
        ancestrais: '',
        previsao: 'Previsão da saúde: o que tende a acontecer',
        bom: isPositive ? 'Se sustentar o cuidado, o que firma' : 'Se corrigir, o que abre no corpo',
        ruim: isPositive ? 'Se largar o cuidado, o que pesa' : 'Se não corrigir, o que pesa no corpo',
        naoFazer: 'O que não fazer com o corpo',
      };
    case 5:
      return {
        abertura: 'A demanda que está na mesa',
        situacao: 'Quem está contra e como ataca',
        maioral: maioral('guarda de pé, inimigo sem brecha', 'pessoa exposta, oposição ganhando espaço'),
        ancestrais: '',
        previsao: 'Previsão da disputa: quem tende a vencer',
        bom: isPositive ? 'Se sustentar a guarda, o que firma' : 'Se corrigir a exposição, o que abre',
        ruim: isPositive ? 'Se baixar a guarda, o que pesa' : 'Se não corrigir, o que pesa na disputa',
        naoFazer: 'O que não fazer na disputa',
      };
    case 6:
      return {
        abertura: 'Para onde a pessoa está caminhando',
        situacao: 'O que esse caminho cobra',
        maioral: maioral('rumo aberto, guarda na estrada', 'rumo travado, escolha cobrando preço'),
        ancestrais: '',
        previsao: 'Previsão do rumo: o que tende a acontecer',
        bom: isPositive ? 'Se sustentar o rumo, o que firma' : 'Se corrigir a rota, o que abre',
        ruim: isPositive ? 'Se largar o rumo no meio, o que pesa' : 'Se não corrigir, o que pesa no caminho',
        naoFazer: 'O que não fazer no caminho',
      };
    case 7:
      return {
        abertura: 'A linhagem que responde nesta caída',
        situacao: 'O que esta raiz pede',
        maioral: maioral('linhagem sustentando a coroa', 'linhagem cobrando acerto'),
        ancestrais: '',
        previsao: 'Previsão da raiz: o que tende a se repetir ou se firmar',
        bom: isPositive ? 'Se sustentar a raiz, o que firma' : 'Se acertar a raiz, o que abre',
        ruim: isPositive ? 'Se largar a raiz, o que pesa' : 'Se não acertar, o que pesa na linhagem',
        naoFazer: 'O que não fazer com a raiz',
      };
    case 8:
      return {
        abertura: 'Quem é o Exu Ancestral que acompanha',
        situacao: 'Como o Exu responde e atua neste cruzamento',
        maioral: maioral('Exu respondendo firme e abrindo o caminho', 'Exu cobrando acerto e firmeza antes de abrir'),
        ancestrais: 'Palavra de direção do Exu Ancestral',
        previsao: 'Previsão com o Exu confirmado',
        bom: isPositive ? 'Se firmar e andar com este Exu' : 'Se acertar a firmeza com este Exu',
        ruim: isPositive ? 'Se largar a disciplina do Exu' : 'Se ignorar a cobrança do Exu',
        naoFazer: 'O que não fazer diante deste Exu',
      };
    default:
      return {
        abertura: 'Quem é a Pombagira Ancestral que acompanha',
        situacao: 'Como a Pombagira responde e atua neste cruzamento',
        maioral: maioral('Pombagira respondendo firme e sustentando a coroa', 'Pombagira cobrando limite, corte ou acerto'),
        ancestrais: 'Palavra de direção da Pombagira Ancestral',
        previsao: 'Previsão com a Pombagira confirmada',
        bom: isPositive ? 'Se firmar e honrar esta Pombagira' : 'Se acertar a firmeza com esta Pombagira',
        ruim: isPositive ? 'Se largar o zelo e a palavra' : 'Se ignorar o aviso da Pombagira',
        naoFazer: 'O que não fazer diante desta Pombagira',
      };
  }
}

export function buildCaidaReading(cast: CastResult): CaidaReading {
  const fallNumber = cast.fallNumber >= 1 && cast.fallNumber <= 9 ? cast.fallNumber : 1;
  const arcanaFallNumber = fallNumber >= 8 ? 7 : fallNumber;
  const definition = getCaidaDefinition(fallNumber);
  const tema = TEMA_CAIDA[fallNumber] || TEMA_CAIDA[7];
  const titulos = titulosDaCaida(fallNumber, cast.maioral === 'positive');
  const origin = getOriginKingdom(cast);
  const direction = oracleKingdoms[cast.tridentDirection] || oracleKingdoms[1];
  const originKey = normalizeKingdomKey(origin.id);
  const directionKey = normalizeKingdomKey(direction.id);
  const isPositive = cast.maioral === 'positive';
  const isSpiritual = isCoinSpiritual(cast.coin);
  const isClosed = isAllCowriesClosed(cast);
  const sameKingdom = originKey === directionKey;

  const originCatalog = kingdoms.find((k) => k.id === originKey);
  const directionCatalog = kingdoms.find((k) => k.id === directionKey);
  const originItems = originCatalog?.oracleCaidas7.find((c) => c.caidaNumber === arcanaFallNumber)?.items;
  const originHeadItems = originCatalog?.oracleCaidas7.find((c) => c.caidaNumber === 1)?.items;
  const combo = getKingdomCombinationByKeys(originKey, directionKey);
  const entitiesInfo = getEntitiesForCast(cast);

  const ladoAtual = itemBruto(
    originItems,
    isPositive ? ['Positivo', 'Maioral +', 'Vitória'] : ['Negativo', 'Maioral −', 'Maioral -', 'Derrota']
  );
  const ladoOutro = itemBruto(
    originItems,
    isPositive ? ['Negativo', 'Maioral −', 'Maioral -', 'Derrota'] : ['Positivo', 'Maioral +', 'Vitória']
  );
  const nucleo = itemBruto(originHeadItems, ['Núcleo']);
  const condutaReino = itemBruto(originHeadItems, ['Conduta do Reino']);
  const moedaItem = itemBruto(originItems, [isSpiritual ? 'Cara' : 'Coroa']);
  const inimigo = itemBruto(originItems, ['Inimigo típico']);
  const pacto = itemBruto(originItems, ['Pacto de Raiz & Linhagem']);

  const reinoOrigem = kingdomArcana[originKey];
  const reinoDirecao = kingdomArcana[directionKey];
  const temaOrigem = reinoOrigem?.temas[arcanaFallNumber];
  const temaDirecao = sameKingdom ? undefined : reinoDirecao?.temas[arcanaFallNumber];

  // Nenhuma frase se repete entre blocos da mesma caída — nem igual,
  // nem quase igual dizendo a mesma coisa com outra roupa.
  const palavrasConteudo = (frase: string): Set<string> =>
    new Set(
      frase
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((palavra) => palavra.length > 3)
    );
  const frasesUsadas: Set<string>[] = [];
  // forcar: bloco que nunca some (resultado bom/ruim, O QUE FAZER,
  // trabalho de limpeza) entra mesmo se frase parecida já foi dita —
  // título sem conteúdo e limpeza só com "nada para fazer em casa"
  // são defeito, não economia de texto.
  const bloco = (partes: string[], forcar = false): string => {
    const saida: string[] = [];
    for (const parte of partes) {
      for (const frase of frasesDe(parte)) {
        const palavras = palavrasConteudo(frase);
        const repetida = !forcar && frasesUsadas.some((usada) => {
          if (palavras.size < 5 || usada.size < 5) return false;
          let comuns = 0;
          palavras.forEach((palavra) => {
            if (usada.has(palavra)) comuns++;
          });
          return comuns / Math.min(palavras.size, usada.size) > 0.5;
        });
        if (repetida) continue;
        frasesUsadas.push(palavras);
        saida.push(frase);
      }
    }
    return saida.join(' ');
  };

  const directionalTextForFall = (
    crossing: DirectionalCrossing,
    fall: number,
    positive: boolean
  ): string => {
    switch (fall) {
      case 1:
        return positive ? crossing.c1Pos : crossing.c1Neg;
      case 2:
        return positive ? crossing.c2Pos : crossing.c2Neg;
      case 3:
        return positive ? crossing.c3Pos : crossing.c3Neg;
      case 4:
        return positive ? crossing.c4Pos : crossing.c4Neg;
      case 5:
        return positive ? crossing.c5Pos : crossing.c5Neg;
      case 6:
        return positive ? crossing.c6Pos : crossing.c6Neg;
      default:
        return positive ? crossing.c7Pos : crossing.c7Neg;
    }
  };

  const regenteKey = isClosed ? directionKey : originKey;
  const directional = getDirectionalCrossing(regenteKey, directionKey);
  const nucleoOracular = REINO_ORACULAR_NUCLEO[regenteKey];
  const direcaoOracular = REINO_ORACULAR_NUCLEO[directionKey];
  const oracularSentence = composeOracularSentence({
    fallNumber,
    originKey,
    directionKey,
    isPositive,
    isSpiritual,
    isClosed,
  });
  const directionalFallInsight = directionalTextForFall(directional, fallNumber, isPositive);
  const goldenRuleReminder = getGoldenRuleReminder(regenteKey, directionKey, isPositive, fallNumber);

  const moedaRotulo = isSpiritual ? 'Moeda espiritual (Cara)' : 'Moeda material (Coroa)';
  const closedLead = isClosed
    ? frasesDe(limparTextoDeLeitura(getAllClosedCaidaMeaning(fallNumber, cast.maioral)))[0] || ''
    : '';
  const direcaoComoEsta =
    !isClosed && !sameKingdom && temaDirecao
      ? `No campo de ${direcaoOracular.shortName}: ${minusculaInicial(temaDirecao.comoEsta)}`
      : '';
  const situacaoBase = isClosed ? closedLead : temaOrigem?.comoEsta || ladoAtual;

  const blocos: CaidaBloco[] = [];
  const por = (titulo: string, texto: string, destaque: CaidaBlocoDestaque = 'normal') => {
    if (titulo && texto) blocos.push({ titulo, texto, destaque });
  };

  // Moeda Cara/Coroa dos reinos nas caídas 2–4 nomeia demanda/peso:
  // com Maioral aberto ela contradiz a leitura, então só entra na
  // caída fechada. Na 5ª o ataque nomeado convive com guarda de pé;
  // em 1ª, 6ª e 7ª o item é de identidade/campo, não de trava.
  const moedaSituacao =
    moedaItem && (isPositive && fallNumber >= 2 && fallNumber <= 4 ? false : true)
      ? moedaItem
      : '';

  // Abertura e situação: cada caída fala claro da sua área com gramática direcional (Origem → Direção).
  if (fallNumber === 1) {
    por(
      titulos.abertura,
      bloco([
        oracularSentence,
        directionalFallInsight,
        nucleoOracular.caida1Profile.coreStyle,
        nucleoOracular.caida1Profile.strength,
        nucleo,
        condutaReino,
      ])
    );
    por(
      titulos.situacao,
      bloco([
        isPositive
          ? nucleoOracular.caida1Profile.underPressurePos
          : nucleoOracular.caida1Profile.underPressureNeg,
        `Ponto cego desta cabeça: ${minusculaInicial(nucleoOracular.caida1Profile.blindSpot)}`,
        isSpiritual
          ? nucleoOracular.caida1Profile.caraAnchor
          : nucleoOracular.caida1Profile.coroaAnchor,
        closedLead,
        !isClosed && combo ? limparTextoDeLeitura(combo.personalityImpact || '') : '',
      ])
    );
  } else if (fallNumber === 2) {
    por(
      titulos.abertura,
      bloco([
        oracularSentence,
        directionalFallInsight,
        isPositive ? AMOR_ESTADO[regenteKey].aberto : AMOR_ESTADO[regenteKey].fechado,
        situacaoBase,
        direcaoComoEsta,
      ])
    );
    por(
      titulos.situacao,
      bloco([
        isPositive ? AMOR_MENTIRA[regenteKey].aberto : AMOR_MENTIRA[regenteKey].fechado,
        moedaSituacao ? `${moedaRotulo}, onde mora a questão: ${minusculaInicial(moedaSituacao)}` : '',
        goldenRuleReminder,
      ])
    );
  } else if (fallNumber === 3) {
    por(
      titulos.abertura,
      bloco([oracularSentence, directionalFallInsight, situacaoBase, direcaoComoEsta])
    );
    por(
      titulos.situacao,
      bloco([
        isPositive ? DINHEIRO_TRAVA[regenteKey].aberto : DINHEIRO_TRAVA[regenteKey].fechado,
        moedaSituacao ? `${moedaRotulo}, onde mora a questão: ${minusculaInicial(moedaSituacao)}` : '',
        goldenRuleReminder,
      ])
    );
  } else if (fallNumber === 4) {
    por(
      titulos.abertura,
      bloco([oracularSentence, directionalFallInsight, situacaoBase, direcaoComoEsta])
    );
    por(
      titulos.situacao,
      bloco([
        isSpiritual
          ? isPositive
            ? 'Moeda espiritual (Cara): a guarda do corpo está firme e sustenta o tratamento. Peso de demanda não está mandando aqui; o cuidado é manter guarda e corpo em ordem.'
            : 'Moeda espiritual (Cara): tem peso no corpo pedindo limpeza — demanda ou espírito encostado comendo força e sono, junto do que o exame mostrar. Limpeza e médico juntos, um não troca o outro.'
          : isPositive
            ? 'Moeda material (Coroa): o corpo responde ao costume certo — sono, comida, horário e tratamento seguido. É manter o que está funcionando.'
            : 'Moeda material (Coroa): a raiz está no costume que adoece — sono quebrado, excesso, exame adiado e sintoma ignorado. Corrige-se com cuidado concreto, não com promessa.',
        moedaSituacao ? `Em ${nucleoOracular.shortName}, isso aparece assim: ${minusculaInicial(moedaSituacao)}` : '',
        goldenRuleReminder,
      ])
    );
  } else if (fallNumber === 5) {
    por(
      titulos.abertura,
      bloco([oracularSentence, directionalFallInsight, situacaoBase, direcaoComoEsta])
    );
    por(
      titulos.situacao,
      bloco([
        inimigo ? `Quem está contra atua assim: ${minusculaInicial(inimigo)}` : '',
        moedaSituacao ? `${moedaRotulo}, onde mora a questão: ${minusculaInicial(moedaSituacao)}` : '',
        goldenRuleReminder,
      ])
    );
  } else if (fallNumber === 6) {
    por(
      titulos.abertura,
      bloco([oracularSentence, directionalFallInsight, situacaoBase, direcaoComoEsta])
    );
    por(
      titulos.situacao,
      bloco([
        (temaDirecao || temaOrigem)?.conselho
          ? `O caminho cobra pelo ${direction.name}, e a exigência é clara: ${minusculaInicial((temaDirecao || temaOrigem)!.conselho)}`
          : '',
        moedaSituacao ? `${moedaRotulo}, onde mora a questão: ${minusculaInicial(moedaSituacao)}` : '',
        goldenRuleReminder,
      ])
    );
  } else if (fallNumber === 8) {
    const closestExu = entitiesInfo.ancestralEntities.exuAncestral;
    por(
      titulos.abertura,
      bloco([
        oracularSentence,
        directionalFallInsight,
        closestExu
          ? `Ponte mais próxima neste cruzamento para Exu Ancestral: ${closestExu.name} (${limparTextoDeLeitura(closestExu.meaning)}).`
          : '',
        situacaoBase,
        direcaoComoEsta,
      ])
    );
    por(
      titulos.situacao,
      bloco([
        closestExu?.ancestralRootRole ? limparTextoDeLeitura(closestExu.ancestralRootRole) : '',
        goldenRuleReminder,
      ])
    );
  } else if (fallNumber === 9) {
    const closestPombagira = entitiesInfo.ancestralEntities.pombagiraAncestral;
    por(
      titulos.abertura,
      bloco([
        oracularSentence,
        directionalFallInsight,
        closestPombagira
          ? `Ponte mais próxima neste cruzamento para Pombagira Ancestral: ${closestPombagira.name} (${limparTextoDeLeitura(closestPombagira.meaning)}).`
          : '',
        situacaoBase,
        direcaoComoEsta,
      ])
    );
    por(
      titulos.situacao,
      bloco([
        closestPombagira?.ancestralRootRole ? limparTextoDeLeitura(closestPombagira.ancestralRootRole) : '',
        goldenRuleReminder,
      ])
    );
  } else {
    por(
      titulos.abertura,
      bloco([oracularSentence, directionalFallInsight, situacaoBase, direcaoComoEsta, pacto])
    );
    por(
      titulos.situacao,
      bloco([goldenRuleReminder])
    );
  }

  // Maioral +/−: eixo central da caída, com consequência prática nomeada e regra de ouro quando aplicável.
  por(
    titulos.maioral,
    bloco([
      ladoAtual,
      isPositive ? MAIORAL_CONSEQUENCIA[fallNumber].aberto : MAIORAL_CONSEQUENCIA[fallNumber].fechado,
      goldenRuleReminder,
      fallNumber === 1 && moedaItem
        ? `${moedaRotulo}, onde mora a questão: ${minusculaInicial(moedaItem)}`
        : '',
    ]),
    'maioral'
  );

  // O que os ancestrais falam (1ª, 2ª, 8ª e 9ª).
  if (titulos.ancestrais) {
    const conselhoDirecao = (temaDirecao || temaOrigem)?.conselho || '';
    const closest8 = entitiesInfo.ancestralEntities.exuAncestral;
    const closest9 = entitiesInfo.ancestralEntities.pombagiraAncestral;
    por(
      titulos.ancestrais,
      bloco([
        fallNumber === 8 && closest8?.oracleVoice
          ? `Voz do Exu mais próximo (${closest8.name}): “${limparTextoDeLeitura(closest8.oracleVoice)}”`
          : fallNumber === 9 && closest9?.oracleVoice
            ? `Voz da Pombagira mais próxima (${closest9.name}): “${limparTextoDeLeitura(closest9.oracleVoice)}”`
            : '',
        conselhoDirecao
          ? fallNumber === 1
            ? `O recado deles para essa cabeça, em ${direcaoOracular.shortName}, é direto: ${minusculaInicial(conselhoDirecao)}`
            : fallNumber === 2
              ? `O recado deles no amor, em ${direcaoOracular.shortName}, é direto: ${minusculaInicial(conselhoDirecao)}`
              : `Direção prática em ${direcaoOracular.shortName}: ${minusculaInicial(conselhoDirecao)}`
          : '',
      ])
    );
  }

  // Previsão oracular concreta: visão do que vem + cruzamento Origem → Direção + sinal na moeda + ritmo.
  const forecast = buildOraclePrevisao({
    fallNumber,
    regenteKey,
    directionKey,
    isPositive,
    isSpiritual,
  });
  por(
    titulos.previsao,
    [
      forecast.visaoPrincipal,
      forecast.cruzamentoHorizonte,
      forecast.manifestacaoMoeda,
      forecast.ritmo,
    ]
      .filter(Boolean)
      .join('\n\n'),
    'visao'
  );
  // Resultado nunca some; o lado outro entra só se ainda não foi dito.
  const blocoBom = [
    bloco([tema.resultadoAberto], true),
    bloco([!isPositive && ladoOutro ? `O que abre, nomeado: ${minusculaInicial(ladoOutro)}` : '']),
  ]
    .filter(Boolean)
    .join(' ');
  const blocoRuim = [
    bloco([tema.resultadoFechado], true),
    bloco([isPositive && ladoOutro ? `O risco, nomeado: ${minusculaInicial(ladoOutro)}` : '']),
  ]
    .filter(Boolean)
    .join(' ');
  if (isPositive) {
    por(titulos.bom, blocoBom, 'previsao-bom');
    por(titulos.ruim, blocoRuim, 'previsao-ruim');
  } else {
    por(titulos.ruim, blocoRuim, 'previsao-ruim');
    por(titulos.bom, blocoBom, 'previsao-bom');
  }

  // Conselho: O QUE FAZER destacado em todas as caídas (sem receita caseira de ritual).
  const fazerItens = bloco(
    (isPositive ? tema.fazerAberto : tema.fazerFechado).map((passo) => `${passo}.`),
    true
  );
  const directionalFazer = isPositive ? directional.fazerPos : directional.fazerNeg;
  const fazerConselho = bloco([directionalFazer, temaOrigem?.conselho || '']);
  por('O QUE FAZER', [fazerItens, fazerConselho].filter(Boolean).join(' '), 'fazer');
  por(
    titulos.naoFazer,
    bloco([...tema.naoFazer.map((proibicao) => `${proibicao}.`), directional.evitar]),
    'nao-fazer'
  );
  if (!isPositive) {
    por(
      'Trabalho de limpeza',
      bloco(
        [
          `Trabalho de limpeza nesta caída, feito pelo Tata: ${tema.trabalhoMotivo}. Nada para fazer em casa.`,
        ],
        true
      ),
      'trabalho'
    );
  }

  const povoDoCruzamento = (
    catalogo: typeof originCatalog,
    outroKey: KingdomId
  ): string => {
    if (!catalogo?.peoples49?.length) return '';
    const palavras = POVO_PALAVRA[outroKey];
    const nomesPontes = new Set(entitiesInfo.directBridgeEntities.map((ent) => ent.name));
    const achado =
      catalogo.peoples49.find((povo) =>
        palavras.some((palavra) =>
          new RegExp(`(^|[^a-zà-ÿ])${palavra.toLowerCase()}([^a-zà-ÿ]|$)`, 'i').test(
            povo.name.toLowerCase()
          )
        )
      ) ||
      catalogo.peoples49.find((povo) =>
        (povo.rulers || '').split(' e ').some((nome) => nomesPontes.has(nome.trim()))
      );
    if (!achado) return '';
    return `${achado.name}${achado.rulers ? `, sob ${achado.rulers}` : ''}`;
  };
  const povoNome = povoDoCruzamento(originCatalog, directionKey);

  const fundamento = [
    combo ? `${origin.name} × ${direction.name} — ${combo.formula}.` : '',
    !sameKingdom && !isClosed
      ? `Direção do jogo: ${nucleoOracular.shortName} (${nucleoOracular.keyword}) → ${direcaoOracular.shortName} (${direcaoOracular.keyword}). ${directional.inverseHint}`
      : `Palavra-chave regente: ${nucleoOracular.shortName} (${nucleoOracular.keyword}) — "${nucleoOracular.phraseKey}"`,
    povoNome ? `Povo que responde: ${povoNome}.` : '',
    reinoOrigem
      ? `${getKingdomShortName(origin.name)}: ${reinoOrigem.fundamento}.${sameKingdom || !reinoDirecao ? '' : ` ${getKingdomShortName(direction.name)}: ${reinoDirecao.fundamento}.`}`
      : '',
  ]
    .filter(Boolean)
    .join(' ');
  por('Fundamento do cruzamento', fundamento, 'fundamento');

  const grupoNomes = (grupo: EntityCrossingGroup, tipo: 'exu' | 'pombagira'): string =>
    entitiesInfo.allCrossingEntities
      .filter(
        (ent) =>
          ent.type === tipo && classifyEntityInCrossing(ent, originKey, directionKey) === grupo
      )
      .map((ent) => ent.name)
      .join(', ');
  const linhaGrupo = (rotulo: string, grupo: EntityCrossingGroup): string => {
    const exus = fallNumber === 9 ? '' : grupoNomes(grupo, 'exu');
    const pombagiras = fallNumber === 8 ? '' : grupoNomes(grupo, 'pombagira');
    if (!exus && !pombagiras) return '';
    if (fallNumber === 8) return `${rotulo} — Exus: ${exus}.`;
    if (fallNumber === 9) return `${rotulo} — Pombagiras: ${pombagiras}.`;
    return `${rotulo} — Exus: ${exus || 'nenhum'}. Pombagiras: ${pombagiras || 'nenhuma'}.`;
  };
  const entidadesPossiveis = [
    linhaGrupo(sameKingdom ? 'Nascidos neste reino' : 'Ponte direta', 'ponte-direta'),
    linhaGrupo(`Do ${origin.name}`, 'do-reino-origem'),
    sameKingdom ? '' : linhaGrupo(`Do ${direction.name}`, 'do-reino-direcao'),
    linhaGrupo('Ligados pelo fundamento secundário', 'ligada-secundario'),
    fallNumber === 7
      ? 'Quem é o Exu confirma na 8ª caída extra; quem é a Pombagira, na 9ª caída extra.'
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  // 7 perguntas clássicas decididas pelo cast: resposta do Maioral
  // (+/−) + moeda concreta do tema. Nada de cláusula de molde no fim
  // ("quem responde neste jogo é...", "é para esse campo que esta
  // resposta anda", "resposta decidida por este jogo..."): isso é
  // texto inútil repetido, não leitura. A frase da moeda é filtrada
  // pelo polo — cláusula que afirma o lado contrário do Maioral
  // (demanda pegada em caída aberta, caminho aberto em caída
  // fechada) sai; fica só o que confirma a resposta dada.
  const MARCADORES_LADO_FECHADO = [
    'fechado aqui', 'fechado no espiritual', 'fechado na moeda',
    'quando fecha', 'moeda espiritual fecha', 'moeda espiritual fechada',
    'se a moeda cai', 'cuidado imediato', 'urgência se mede',
    'cobra limpeza imediata', 'demanda pegada', 'saúde enfraquecida',
    'melhora travada', 'cansaço de demanda', 'guarda baixa é',
    'guarda baixa deixa', 'trabalho feito aparece como caminho fechado',
    'trabalho feito se mostra', 'cobrança ancestral aparece',
    'cobrança ancestral fecha', 'maioral negando', 'objetivo negado',
    'travado ou voltado contra', 'fechado é estática', 'caminho fechando',
    'se tudo fecha', 'trava por dentro costuma', 'o jogo mostra cobrança',
    'traição aparece como', 'mentira se mostra em caminho de amor cortado',
    'pessoa comprometida aparece', 'laço escondido se mostra',
    'dívida que nunca acaba', 'caminho de dinheiro furado',
    'dinheiro que não fica', 'guarda de dinheiro sem firmeza',
    'inimigo de perto aparece', 'inimigo de perto tem presença',
    'padrão repetido é', 'padrão da família pesa',
    'espiritualidade também fecha', 'caminho fechado também é falta',
    'espera boa é espera', 'se enfraqueceu', 'guarda dormindo',
    'corpo sem descanso', 'demanda contra você aparece', 'peso que não nasceu no seu corpo',
    'saudade sem fato nenhum', 'sem fato nenhum, não alimente',
    'caminho fechado repetido não vira',
    'demanda contra você se mostra', 'língua contra o nome é demanda',
    'língua contra o nome gira', 'quando só um carrega',
    'só desejo sem guarda', 'sociedade com demanda escondida',
    'fechado, tem demanda', 'fechado, a casa atual', 'sem sinal nenhum',
    'demanda também se alimenta', 'demanda de parente',
    'padrão se repete em hábito', 'cobrança também mora em herança',
    'bater de frente é briga', 'prometeu e falhou', 'guarda largada',
    'se descansar não resolve', 'carga segurando o corpo trava',
    'quem corta a raiz seca', 'sonho de preocupação',
    'onde está a trava', 'travado, recolhimento',
    'conta, briga e celular até de madrugada fecham',
    'inimigo de perto se entrega',
  ];
  const MARCADORES_LADO_ABERTO = [
    'volta de verdade aparece', 'volta se mostra em sonho',
    'volta se prova no fato', 'caminho de amor aberto',
    'caminho de amor respondendo', 'amor verdadeiro vem',
    'ligação ainda acesa', 'pensamento forte aparece',
    'encontro de verdade vem', 'relação com futuro tem',
    'emprego aberto vem', 'aumento é lira girando a seu favor',
    'negócio bom tem', 'canal aberto é', 'guarda firme é',
    'guarda firme protege', 'guarda firme fecha', 'guarda firme faz',
    'guarda de pé se mostra', 'demanda do outro lado sendo cortada',
    'virada aparece primeiro', 'maioral a favor aqui',
    'mudança boa vem', 'mudança confirmada vem', 'fase boa vem',
    'objetivo confirmado vem', 'decisão certa é a que a guarda confirma',
    'recado de ancestral vem com clareza', 'entidade firmada aparece em resultado',
    'força firmada se mostra', 'quem guarda se mostra',
    'força de exu abrindo caminho', 'o jogo abre a porta',
    'caminho aberto também se faz', 'caminho aberto se sustenta',
    'a firmeza vem da guarda acordada', 'guarda acordada firma',
    'cabeça firme se faz', 'força se prova no sono',
    'verdade falada de frente limpa', 'caminho livre se mostra',
    'limpeza e firmeza fecham o ralo', 'firmeza de prosperidade faz',
    'manutenção de guarda mantém', 'limpeza junto do tratamento destrava',
    'a escuta se mostra', 'cabeça com silêncio escuta',
    'inimigo de longe só', 'apontando para frente, avança',
    'abrir caminho é contato', 'prometeu e cumpriu',
    'quem cuida da raiz tem copa forte', 'cansaço de corpo melhora',
    'recado verdadeiro não depende', 'pensamento se prova em fato',
    'ação boa é ação preparada', 'porta que responde', 'virada se mostra em sonho',
    'espera boa junta', 'guarda firme mantém caminho aberto',
    'guarda firme sustenta a recuperação',
    'aberto, o tridente aponta para frente',
  ];
  const moedaDecidida = (texto: string): string => {
    const marcadores = isPositive ? MARCADORES_LADO_FECHADO : MARCADORES_LADO_ABERTO;
    const saida: string[] = [];
    for (const frase of frasesDe(texto)) {
      const clausulas = frase
        .replace(/[.!?]+$/, '')
        .split('; ')
        .map((c) => c.trim())
        .filter(Boolean)
        .filter((clausula) => {
          const baixa = clausula.toLowerCase();
          return !marcadores.some((m) => baixa.includes(m));
        });
      if (!clausulas.length) continue;
      const junta = clausulas.join('; ');
      saida.push(`${junta.charAt(0).toUpperCase()}${junta.slice(1)}.`);
    }
    const decidida = saida.join(' ');
    if (!decidida || /^(no|na|fechado|com a moeda)/i.test(decidida)) return decidida;
    return `${isSpiritual ? 'Na moeda espiritual' : 'Na moeda material'}, ${minusculaInicial(decidida)}`;
  };
  const perguntasClassicas = (caidaQuestions[fallNumber] || []).map((q) => {
    const moedaBruta = limparTextoDeLeitura(isSpiritual ? q.moedaEspiritual : q.moedaMaterial);
    const moedaSemCondicional = moedaBruta.replace(/^Se [^,.]{0,45},\s*/i, '');
    const moedaComRotulo =
      moedaSemCondicional !== moedaBruta && moedaSemCondicional
        ? `${isSpiritual ? 'No espiritual' : 'No material'}, ${minusculaInicial(moedaSemCondicional)}`
        : moedaSemCondicional;
    return {
      pergunta: q.pergunta,
      resposta: [isPositive ? q.respostaAberta : q.respostaFechada, moedaDecidida(moedaComRotulo)]
        .filter(Boolean)
        .join(' '),
    };
  });

  return {
    fallNumber,
    title: definition.title,
    theme: definition.theme,
    originName: origin.name,
    directionName: direction.name,
    maioralLabel: isPositive ? 'Maioral aberto (+)' : 'Maioral fechado (−)',
    coinLabel: moedaRotulo,
    isPositive,
    blocos,
    perguntasClassicas,
    entidadesPossiveis,
    fundamento,
  };
}

/**
 * Quebra um texto corrido em parágrafos curtos, por frase, sem mudar
 * nenhuma palavra: junta frases até o limite e abre parágrafo novo.
 * Frase muito longa com ponto e vírgula também abre respiro ali.
 * É só organização de leitura — tela, WhatsApp e PDF usam a mesma quebra.
 */
export function quebrarTextoEmParagrafos(texto: string, limite = 240): string[] {
  const limpo = (texto || '').replace(/\s+/g, ' ').trim();
  if (!limpo) return [];
  const frases = limpo
    .split(/(?<=[.!?]["”']?)\s+(?=[A-ZÁÉÍÓÚÀÂÊÔÃÕÇ“"0-9])/)
    .map((frase) => frase.trim())
    .filter(Boolean)
    .flatMap((frase) => {
      if (frase.length <= 380 || !frase.includes('; ')) return [frase];
      const partes = frase.split('; ');
      return partes.map((parte, i) => (i < partes.length - 1 ? `${parte.trim()};` : parte.trim()));
    });
  const paragrafos: string[] = [];
  let atual = '';
  for (const frase of frases) {
    if (!atual) {
      atual = frase;
    } else if (atual.length + 1 + frase.length <= limite) {
      atual = `${atual} ${frase}`;
    } else {
      paragrafos.push(atual);
      atual = frase;
    }
  }
  if (atual) paragrafos.push(atual);
  return paragrafos;
}

/**
 * Um bloco de leitura em texto (WhatsApp/PDF): título próprio em
 * negrito, sozinho na linha, e o texto em parágrafos curtos separados
 * por linha em branco. Nada de título colado no meio do textão.
 */
export function formatarBlocoDeTexto(titulo: string, texto: string): string[] {
  const paragrafos = quebrarTextoEmParagrafos(texto);
  if (paragrafos.length === 0) return [];
  const linhas: string[] = [`*${titulo}*`];
  paragrafos.forEach((paragrafo, i) => {
    if (i > 0) linhas.push('');
    linhas.push(paragrafo);
  });
  return linhas;
}

/** Junta blocos de texto com uma linha em branco de respiro entre eles. */
export function juntarBlocosDeTexto(blocos: string[][]): string[] {
  const linhas: string[] = [];
  for (const bloco of blocos) {
    if (bloco.length === 0) continue;
    if (linhas.length > 0) linhas.push('');
    linhas.push(...bloco);
  }
  return linhas;
}

/** Linha divisória do bloco de maior destaque da leitura. */
export const DIVISORIA_DESTAQUE = '━━━━━━━━━━━━━━━━━━━━━━━━━━━━';

/**
 * A mesma leitura em texto para WhatsApp/PDF, organizada para ler:
 * os mesmos blocos e títulos próprios da tela, em negrito e caixa
 * alta, parágrafos curtos e linha em branco separando os blocos.
 * "O QUE FAZER" é o bloco de maior destaque, cercado por divisórias.
 * Depois dos blocos: as 7 perguntas clássicas e as entidades
 * possíveis por proximidade. O fundamento já é o último bloco da
 * leitura, curto, sem repetir em outro lugar.
 */
export function formatCaidaReadingText(reading: CaidaReading): string[] {
  const blocosTexto = reading.blocos.map((blocoLeitura) => {
    const paragrafos = quebrarTextoEmParagrafos(blocoLeitura.texto);
    if (paragrafos.length === 0) return [];
    const corpo = paragrafos.flatMap((paragrafo, i) => (i > 0 ? ['', paragrafo] : [paragrafo]));
    if (blocoLeitura.destaque === 'fazer') {
      return [DIVISORIA_DESTAQUE, '*O QUE FAZER*', DIVISORIA_DESTAQUE, ...corpo];
    }
    return [`*${blocoLeitura.titulo.toUpperCase()}*`, ...corpo];
  });
  const perguntas = (reading.perguntasClassicas || []).map((q, i) =>
    formatarBlocoDeTexto(`${i + 1}. ${q.pergunta.toUpperCase()}`, q.resposta)
  );
  const entidadesLinhas = (reading.entidadesPossiveis || '')
    .split('\n')
    .map((linha) => linha.trim())
    .filter(Boolean);
  return juntarBlocosDeTexto([
    ...blocosTexto,
    ...(perguntas.length
      ? [[DIVISORIA_DESTAQUE, '*PERGUNTAS CLÁSSICAS DESTA CAÍDA*', DIVISORIA_DESTAQUE], ...perguntas]
      : []),
    entidadesLinhas.length
      ? ['*ENTIDADES POSSÍVEIS, POR PROXIMIDADE*', ...entidadesLinhas]
      : [],
  ]);
}

/**
 * 7ª CAÍDA — LINHAGEM, POSSIBILIDADES E RECADO DOS ANCESTRAIS.
 *
 * Palavra do Tata: a última caída fala da linhagem/ancestralidade, mas
 * NÃO determina quem são os ancestrais. Joga-se de novo para cada um —
 * uma vez quem é o Exu, depois quem é a Pombagira — aí vê e confirma.
 * Por isso aqui não se crava "teu Exu é X, tua Pombagira é Y": mostra-se
 * a linhagem (raiz, herança, padrão de família, o que cobra e o que
 * sustenta, do cruzamento origem × direção, do Maioral, da moeda e do
 * tratado existente), a lista de possibilidades pela regra antiga
 * (pontes, origem, direção, ligadas; proximidade primeiro) com as
 * pontes mais próximas destacadas como "mais próximas do cruzamento",
 * e no final a resposta direta: o que os ancestrais querem dizer,
 * montada dos recados (oracleVoice) do Exu e da Pombagira mais
 * próximos do cruzamento — sem cravar que são os ancestrais da pessoa.
 * Só a escolha manual do Tata no Estúdio vale como confirmada, e vai
 * rotulada assim onde aparecer.
 */
export interface SeventhAncestryRecado {
  entity: AncestralEntity;
  /** Ex.: "Recado do Exu mais próximo do cruzamento" / "confirmado pelo Tata". */
  rotulo: string;
  /** De onde a entidade vem no cruzamento (ponte, reino, ligada) ou a confirmação. */
  ponte: string;
  /** oracleVoice limpa, na voz direta da entidade. */
  recado: string;
  confirmedByTata: boolean;
}

export interface SeventhCaidaAncestry {
  crossingLabel: string;
  exuCrossingLabel: string;
  pombagiraCrossingLabel: string;
  fromExtraCaidas?: boolean;
  /** Como se confirma quem são os ancestrais (8ª e 9ª caídas extras ou dois jogos). */
  confirmacao: string;
  linhagem: {
    raiz: string;
    herancaEPadrao: string;
    oQueCobra: string;
    oQueSustenta: string;
  };
  possibilidades: {
    exus: AncestralEntity[];
    pombagiras: AncestralEntity[];
    /** Resumo em texto: pontes nomeadas + contagem por grupo, proximidade primeiro. */
    exusResumo: string;
    pombagirasResumo: string;
  };
  /** Pontes mais próximas do cruzamento (ou o confirmado pelo Tata). Não é sentença. */
  maisProximos: {
    exu: AncestralEntity | null;
    pombagira: AncestralEntity | null;
  };
  confirmados: { exu: boolean; pombagira: boolean };
  /** Seção final da 7ª caída. */
  oQueAncestraisQueremDizer: {
    titulo: string;
    intro: string;
    recados: SeventhAncestryRecado[];
  };
}

export interface SeventhCaidaAncestryOptions {
  /** Pergunta/motivo da pessoa, quando o fluxo tem esse campo. */
  question?: string;
  /** Listas de possibilidades de cada jogo (Estúdio do Tata: 1º jogo Exu, 2º jogo Pombagira). */
  exuEntities?: AncestralEntity[];
  pombagiraEntities?: AncestralEntity[];
  exuPrimaryKey?: KingdomId;
  exuCrossedKey?: KingdomId;
  pombagiraPrimaryKey?: KingdomId;
  pombagiraCrossedKey?: KingdomId;
  exuCrossingLabel?: string;
  pombagiraCrossingLabel?: string;
  /** Ponte mais próxima de cada lado (automático) ou nome fixado pelo Tata. */
  closestExu?: AncestralEntity | null;
  closestPombagira?: AncestralEntity | null;
  /** true só na escolha manual do Tata: aí o nome vale como confirmado por ele. */
  exuConfirmedByTata?: boolean;
  pombagiraConfirmedByTata?: boolean;
  exuConfirmedFreeEdit?: boolean;
  pombagiraConfirmedFreeEdit?: boolean;
  fromExtraCaidas?: boolean;
}

function resumoPossibilidades(
  itens: AncestralEntity[],
  primaryKey: KingdomId,
  crossedKey: KingdomId,
  tipo: 'exu' | 'pombagira'
): string {
  if (itens.length === 0) {
    return tipo === 'exu'
      ? 'Nenhum Exu com ligação neste cruzamento.'
      : 'Nenhuma Pombagira com ligação neste cruzamento.';
  }
  const pontes = itens.filter(
    (ent) => classifyEntityInCrossing(ent, primaryKey, crossedKey) === 'ponte-direta'
  );
  const contagem = (grupo: EntityCrossingGroup) =>
    itens.filter((ent) => classifyEntityInCrossing(ent, primaryKey, crossedKey) === grupo).length;
  const partes: string[] = [];
  if (pontes.length > 0) {
    partes.push(
      `pontes diretas, mais próximas do cruzamento: ${pontes.map((ent) => ent.name).join(', ')}`
    );
  }
  const origem = contagem('do-reino-origem');
  const direcao = contagem('do-reino-direcao');
  const ligadas = contagem('ligada-secundario');
  const seguintes: string[] = [];
  if (origem > 0) seguintes.push(`${origem} do reino de origem`);
  if (direcao > 0) seguintes.push(`${direcao} do reino de direção`);
  if (ligadas > 0) seguintes.push(`${ligadas} ligadas pelo fundamento secundário`);
  if (seguintes.length > 0) {
    partes.push(
      pontes.length > 0
        ? `depois das pontes, na ordem de proximidade: ${seguintes.join(', ')}`
        : `na ordem de proximidade: ${seguintes.join(', ')}`
    );
  }
  const rotulo = tipo === 'exu' ? 'Exus possíveis' : 'Pombagiras possíveis';
  return `${rotulo} neste cruzamento: ${itens.length} — ${partes.join('; ')}.`;
}

export function buildSeventhCaidaAncestry(
  cast: CastResult,
  options: SeventhCaidaAncestryOptions = {}
): SeventhCaidaAncestry {
  const cast7: CastResult = { ...cast, fallNumber: 7 };
  const info = getEntitiesForCast(cast7);
  const origin = getOriginKingdom(cast7);
  const direction = oracleKingdoms[cast7.tridentDirection] || oracleKingdoms[1];
  const originKey = normalizeKingdomKey(origin.id);
  const directionKey = normalizeKingdomKey(direction.id);
  const combo = getKingdomCombinationByKeys(originKey, directionKey);
  const isPositive = cast7.maioral === 'positive';
  const isSpiritual = isCoinSpiritual(cast7.coin);

  const exuEntities = options.exuEntities || info.crossingExus;
  const pombagiraEntities = options.pombagiraEntities || info.crossingPombagiras;
  const exuPrimaryKey = options.exuPrimaryKey || info.primaryKingdomKey;
  const exuCrossedKey = options.exuCrossedKey || info.crossedKingdomKey;
  const pombagiraPrimaryKey = options.pombagiraPrimaryKey || info.primaryKingdomKey;
  const pombagiraCrossedKey = options.pombagiraCrossedKey || info.crossedKingdomKey;
  const crossingLabel = `${origin.name} × ${direction.name}`;
  const exuCrossingLabel = options.exuCrossingLabel || crossingLabel;
  const pombagiraCrossingLabel = options.pombagiraCrossingLabel || crossingLabel;

  const exuConfirmed = !!options.exuConfirmedByTata;
  const pombagiraConfirmed = !!options.pombagiraConfirmedByTata;
  const fromExtra = !!options.fromExtraCaidas;
  const closestExu =
    options.closestExu !== undefined ? options.closestExu : info.ancestralEntities.exuAncestral;
  const closestPombagira =
    options.closestPombagira !== undefined
      ? options.closestPombagira
      : info.ancestralEntities.pombagiraAncestral;

  const confirmacao =
    exuConfirmed && pombagiraConfirmed
      ? fromExtra
        ? 'Exu Ancestral (8ª Caída Extra) e Pombagira Ancestral (9ª Caída Extra) confirmados pelo Tata.'
        : 'Exu e Pombagira confirmados pelo Tata nos dois jogos.'
      : exuConfirmed
        ? fromExtra
          ? 'Exu Ancestral confirmado pelo Tata na 8ª Caída Extra. A 9ª Caída Extra descobre e confirma a Pombagira.'
          : 'Exu confirmado pelo Tata no 1º jogo. 2º jogo confirma quem é a Pombagira.'
        : pombagiraConfirmed
          ? fromExtra
            ? 'A 8ª Caída Extra descobre e confirma o Exu. Pombagira Ancestral confirmada pelo Tata na 9ª Caída Extra.'
            : '1º jogo confirma quem é o Exu. Pombagira confirmada pelo Tata no 2º jogo.'
          : fromExtra
            ? 'A descoberta das entidades ancestrais que acompanham a pessoa é feita na 8ª Caída Extra (Exu Ancestral) e na 9ª Caída Extra (Pombagira Ancestral).'
            : 'Quem são os ancestrais confirma jogando de novo: 1º jogo o Exu, 2º jogo a Pombagira.';

  // Linhagem com corpo próprio, só com dado real: tratado do
  // cruzamento, itens da 7ª caída nos dois reinos, fundamento dos
  // reinos, Maioral e moeda. Não copia os blocos da leitura da 7ª
  // caída, que já foram lidos acima dela.
  const comboAncestral = combo ? limparTextoDeLeitura(combo.ancestralImpact || '') : '';
  const itens7Origem = kingdoms
    .find((k) => k.id === originKey)
    ?.oracleCaidas7.find((c) => c.caidaNumber === 7)?.items;
  const itens7Direcao =
    originKey === directionKey
      ? undefined
      : kingdoms
          .find((k) => k.id === directionKey)
          ?.oracleCaidas7.find((c) => c.caidaNumber === 7)?.items;

  const usadasLinhagem = new Set<string>();
  const blocoLinhagem = (partes: string[]): string => {
    const saida: string[] = [];
    for (const parte of partes) {
      for (const frase of frasesDe(parte)) {
        const chave = frase.toLowerCase().replace(/\s+/g, ' ');
        if (usadasLinhagem.has(chave)) continue;
        usadasLinhagem.add(chave);
        saida.push(frase);
      }
    }
    return saida.join(' ');
  };

  const raiz = blocoLinhagem([
    `A raiz responde no cruzamento ${crossingLabel}${combo ? ` (${combo.formula})` : ''}.`,
    kingdomArcana[originKey]?.temas[7]?.comoEsta || '',
    originKey === directionKey
      ? 'Direção no mesmo reino da origem: a linhagem fala por um campo só.'
      : kingdomArcana[directionKey]?.temas[7]?.comoEsta
        ? `Pelo ${direction.name}: ${minusculaInicial(kingdomArcana[directionKey].temas[7].comoEsta)}`
        : '',
    isPositive
      ? 'Com o Maioral aberto na raiz, a linhagem está sustentando: quem veio antes segura a pessoa por trás e abre força para firmar casa, sustento e nome.'
      : 'Com o Maioral fechado na raiz, a linhagem está cobrando: pendência antiga pesa na vida de hoje e precisa de acerto antes de qualquer pedido novo à coroa.',
  ]);
  const herancaEPadrao = blocoLinhagem([
    comboAncestral
      ? `A herança que aparece na linhagem é esta: ${minusculaInicial(comboAncestral)}`
      : 'A herança da linhagem aparece no padrão de família que esta caída mostrou.',
    'Na vida concreta, padrão de família aparece no erro que se repete: mesmo tipo de relação que quebra, mesmo prejuízo no dinheiro, mesma culpa e mesmo silêncio aprendidos em casa. Enxergar a repetição é o primeiro acerto; parar de repetir é o segundo.',
  ]);
  const oQueCobra = blocoLinhagem([
    isPositive
      ? 'Com o Maioral aberto na raiz, a cobrança não é de pendência travando a vida: é de conduta — sustentar o que a linhagem abriu sem voltar ao padrão antigo, e honrar quem veio antes com casa e sustento firmados.'
      : 'Com o Maioral fechado na raiz, pendência antiga da família pesa na vida de hoje e cobra acerto antes de qualquer pedido novo à coroa: reconhecer o padrão, acertar o que ficou aberto e parar de repetir.',
    isSpiritual
      ? 'Moeda espiritual (Cara) na raiz: a cobrança nasce na ancestralidade e na coroa — morto, promessa antiga ou padrão do sangue pedindo acerto.'
      : 'Moeda material (Coroa) na raiz: a cobrança aparece na vida material — bem, dívida, nome, casa e jeito de ganhar e gastar aprendido em casa.',
    isPositive
      ? 'Se largar o que a linhagem abriu e voltar ao padrão antigo, a cobrança volta: mesma queda, mesmo prejuízo, mesma dor repetida.'
      : 'Trabalho indicado nesta raiz: trabalho de limpeza, feito pelo Tata, junto do acerto concreto com a família. Nada para fazer em casa.',
  ]);
  const oQueSustenta = blocoLinhagem([
    isPositive
      ? 'Com o Maioral aberto, os ancestrais sustentam a coroa: a linhagem segura a pessoa por trás, e a força herdada empurra para firmar a vida.'
      : 'Mesmo com o Maioral fechado, a linhagem não some: o que sustenta aparece depois da correção, do acerto e do trabalho de limpeza.',
  ]);

  const montarRecado = (
    entity: AncestralEntity | null,
    tipo: 'exu' | 'pombagira',
    primaryKey: KingdomId,
    crossedKey: KingdomId,
    confirmed: boolean,
    freeEdit: boolean | undefined
  ): SeventhAncestryRecado | null => {
    if (!entity) return null;
    const recado = entity.oracleVoice ? limparTextoDeLeitura(entity.oracleVoice) : '';
    if (!recado) return null;
    return {
      entity,
      rotulo: confirmed
        ? tipo === 'exu'
          ? 'Recado do Exu confirmado pelo Tata'
          : 'Recado da Pombagira confirmada pelo Tata'
        : tipo === 'exu'
          ? 'Recado do Exu mais próximo do cruzamento'
          : 'Recado da Pombagira mais próxima do cruzamento',
      ponte: confirmed
        ? freeEdit
          ? 'Confirmado pelo Tata (edição livre)'
          : 'Confirmado pelo Tata'
        : describeEntityBridge(entity, primaryKey, crossedKey),
      recado,
      confirmedByTata: confirmed,
    };
  };

  const recados = [
    montarRecado(closestExu, 'exu', exuPrimaryKey, exuCrossedKey, exuConfirmed, options.exuConfirmedFreeEdit),
    montarRecado(
      closestPombagira,
      'pombagira',
      pombagiraPrimaryKey,
      pombagiraCrossedKey,
      pombagiraConfirmed,
      options.pombagiraConfirmedFreeEdit
    ),
  ].filter((r): r is SeventhAncestryRecado => !!r);

  const pergunta = (options.question || '').trim();
  const intro = blocoLinhagem([
    pergunta
      ? `Você perguntou: “${pergunta}” Perguntando aos mortos, aos ancestrais e às entidades o que eles querem dizer sobre isso, a resposta aparece aqui, no final da 7ª caída.`
      : 'Perguntando aos mortos, aos ancestrais e às entidades o que eles querem dizer, a resposta aparece aqui, no final da 7ª caída.',
    exuConfirmed && pombagiraConfirmed
      ? fromExtra
        ? 'O recado vem do Exu confirmado pelo Tata na 8ª caída extra e da Pombagira confirmada na 9ª caída extra, junto da linhagem que esta caída mostrou.'
        : 'O recado vem de quem o Tata confirmou nos dois jogos, junto da linhagem que esta caída mostrou.'
      : exuConfirmed || pombagiraConfirmed
        ? fromExtra
          ? 'Um recado vem de quem o Tata confirmou nas caídas extras (8ª/9ª); o outro vem da sugestão mais próxima do cruzamento, a confirmar.'
          : 'Um recado vem de quem o Tata confirmou no jogo; o outro, da ponte mais próxima do cruzamento, a confirmar jogando — junto da linhagem que esta caída mostrou.'
        : fromExtra
          ? 'O recado vem das pontes mais próximas sugeridas no momento — para confirmar exatamente qual Exu e qual Pombagira acompanham a pessoa, jogue e confirme na 8ª e na 9ª caídas extras.'
          : 'O recado vem das pontes mais próximas deste cruzamento, junto da linhagem que esta caída mostrou — sem cravar que são os ancestrais da pessoa: quem são, confirma jogando de novo, um jogo para cada um.',
    isPositive
      ? 'A linhagem está sustentando: escute o recado como ordem de sustentação, não como pedido de socorro.'
      : 'A linhagem está cobrando: escute o recado como ordem de correção, antes de pedir caminho novo.',
  ]);

  return {
    crossingLabel,
    exuCrossingLabel,
    pombagiraCrossingLabel,
    fromExtraCaidas: fromExtra,
    confirmacao,
    linhagem: { raiz, herancaEPadrao, oQueCobra, oQueSustenta },
    possibilidades: {
      exus: exuEntities,
      pombagiras: pombagiraEntities,
      exusResumo: resumoPossibilidades(exuEntities, exuPrimaryKey, exuCrossedKey, 'exu'),
      pombagirasResumo: resumoPossibilidades(
        pombagiraEntities,
        pombagiraPrimaryKey,
        pombagiraCrossedKey,
        'pombagira'
      ),
    },
    maisProximos: { exu: closestExu, pombagira: closestPombagira },
    confirmados: { exu: exuConfirmed, pombagira: pombagiraConfirmed },
    oQueAncestraisQueremDizer: {
      titulo: 'O que os ancestrais querem dizer',
      intro,
      recados,
    },
  };
}

/**
 * A 7ª caída em texto para WhatsApp/PDF, organizada para ler:
 * linhagem, possibilidades a confirmar e o recado final, cada parte
 * com título próprio em negrito e caixa alta, parágrafos curtos e
 * linha em branco entre os blocos. Sem cravar ancestral.
 */
export function formatSeventhCaidaAncestryText(ancestry: SeventhCaidaAncestry): string[] {
  const recados = ancestry.oQueAncestraisQueremDizer.recados.map((r) => {
    const paragrafos = quebrarTextoEmParagrafos(r.recado);
    return [
      `*${r.rotulo.toUpperCase()} — ${r.entity.name.toUpperCase()}*`,
      ...paragrafos.flatMap((paragrafo, i) =>
        i > 0 ? ['', `_"${paragrafo}"_`] : [`_"${paragrafo}"_`]
      ),
    ];
  });

  return juntarBlocosDeTexto([
    [
      DIVISORIA_DESTAQUE,
      `*${ancestry.oQueAncestraisQueremDizer.titulo.toUpperCase()}*`,
      DIVISORIA_DESTAQUE,
    ],
    ...recados,
  ]);
}

export interface MacumbaFundamento {
  tipoOperacao: string;
  subtituloOperacao: string;
  localDeEntrega: string;
  padeEMaterial: string;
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
      'Ebó de corte e destrancamento de rua na Encruzilhada: alguidar de barro sem verniz com padê seco de farinha de mandioca crua, cachaça de alambique, azeite de dendê, 7 grãos de pimenta-da-costa socados e 3 pimentas malaguetas; 7 bolas de farinha com água e carvão vegetal moído para recolher trancamento de caminho; 3 a 7 ovos caipiras crus para absorver carga de demanda; bife bovino cru com pimenta-do-reino preta para reter a demanda no solo; vela preta e vermelha.',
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
      'Ebó pesado de sepultamento de demanda, corte de feitiço de morte e afastamento de espírito encostado na Kalunga Pequena: sacudimento com pipoca estourada no dendê e 9 bolas de farinha de mandioca com carvão vegetal moído passadas do pescoço aos pés; padê de dendê quente, cachaça forte, pimenta-da-costa e cinza; bife de fígado ou bofe bovino cru para troca vital (onde o carrego ou enfermidade espiritual fica retido); 7 ou 9 ovos caipiras quebrados no alguidar e vela preta.',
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
      'Ebó de desligamento de cobrança ancestral, luto crônico e maldição familiar na Lomba/Almas: passar pelo corpo bolas de farinha branca fria e pipoca sem sal para recolher o peso e o choro dos mortos; padê de farinha, água e dendê; 7 ou 9 tiras de fita preta e branca medidas no peito da pessoa e cortadas a ferro para romper laços de sofrimento hereditário; 3 ovos caipiras e defumação de mirra, benjoim e incenso ao pé da ladeira.',
    crossingTouchPositive:
      'Elevar o copo de água limpa e o vinho saudando a memória dos antepassados (Bakulu / Ypykuéra) antes de firmar no chão da Lomba, pedindo direção, intuição e firmeza aos antepassados.',
    crossingTouchNegative:
      'Separar na mesa o que é água e reza para as Almas perdidas do que é firmeza de guarda para o Exu e a Pombagira das Almas, desatando o vivo da dor do morto.',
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
      'Perfumar a entrega com essência de rosas ou especiarias (canela/cravo), soprar a fumaça sobre as 7 moedas douradas e saudar o Trono da Lira para chamada de ouro, atração e abertura de portas.',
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
      'Sacudimento de maré vazante na Kalunga Grande para arrastar tormenta emocional, amarração e estagnação: na maré que recua, passar pelo corpo pipoca sem sal, farinha de mandioca crua, 3 ovos caipiras e ramos de Arruda, Guiné e Alfazema, entregando na onda vazante para o mar profundo dissolver no sal; padê de cachaça e dendê firmado na areia; lavar nuca, cabeça e pulsos na água do mar para cortar sujeira de demanda.',
    crossingTouchPositive:
      'Entregar na subida da maré cheia, saudando os Reis da Praia e o povo marujo para que o movimento contínuo das ondas traga fartura, lavagem do peso antigo e abertura de negócios.',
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
      '1ª Caída (Cabeça e Personalidade) em Cara (Espiritual): alerta de demanda ou guarda fraca. Leia esta caída junto das demais; sozinha, ela não confirma feitiço nem causa específica.',
    negativeMaterial:
      '1ª Caída (Cabeça e Personalidade) em Coroa (Material): o alerta aparece no fato concreto, conforme o reino que saiu. Corrija hábito ou conduta somente quando esta caída indicar o ponto concreto de correção.'
  },
  2: {
    positiveSpiritual:
      '2ª Caída (Amor e Alianças) em Cara (Espiritual): mantenha rosas e mel na entrega e peça equilíbrio entre os dois, limpeza de mágoas antigas e proteção espiritual da relação.',
    positiveMaterial:
      '2ª Caída (Amor e Alianças) em Coroa (Material): coloque duas velas lado a lado no mesmo alguidar (ou perfume o trabalho) e peça presença, lealdade, desejo dos dois lados e estabilidade na convivência.',
    negativeSpiritual:
      '2ª Caída (Amor e Alianças) em Cara (Espiritual): tensão de demanda ou mágoa antiga sobre a relação, mas não confirma amarração, inveja ou interferência de terceiros. Compare com as outras caídas e com as anotações do Tata.',
    negativeMaterial:
      '2ª Caída (Amor e Alianças) em Coroa (Material): conflito concreto na relação. Observe fato, limite e se o outro também quer, antes de decidir o próximo passo.'
  },
  3: {
    positiveSpiritual:
      '3ª Caída (Trabalho e Ouro) em Cara (Espiritual): sopre a fumaça do charuto/cigarrilha sobre as 7 moedas e peça que os guardiões abram caminho de negócio e tragam cliente e parceiro antes do concorrente.',
    positiveMaterial:
      '3ª Caída (Trabalho e Ouro) em Coroa (Material): depois que a vela queimar, retire 1 das 7 moedas consagradas no padê e guarde-a na carteira, no cofre ou na gaveta do comércio como firmeza para sustentar o faturamento contínuo.',
    negativeSpiritual:
      '3ª Caída (Trabalho e Ouro) em Cara (Espiritual): alerta de caminho de dinheiro travado por demanda ou inveja; não confirma inveja, feitiço ou praga sem confirmação nas demais caídas.',
    negativeMaterial:
      '3ª Caída (Trabalho e Ouro) em Coroa (Material): mostra dívida, prejuízo ou problema em acordo. Confira contas e contratos para localizar o ponto concreto da perda.'
  },
  4: {
    positiveSpiritual:
      '4ª Caída (Saúde e Vitalidade) em Cara (Espiritual): firmeza para proteger o corpo, ter sono reparador e fechar o corpo contra desgaste e peso.',
    positiveMaterial:
      '4ª Caída (Saúde e Vitalidade) em Coroa (Material): peça sustentação do corpo e, junto da firmeza, mantenha cuidado médico e rotina de recuperação do vigor diário.',
    negativeSpiritual:
      '4ª Caída (Saúde e Vitalidade) em Cara (Espiritual): alerta de peso espiritual sobre o corpo. Peso espiritual sobre o corpo pede limpeza junto do cuidado com a saúde.',
    negativeMaterial:
      '4ª Caída (Saúde e Vitalidade) em Coroa (Material): atenção à saúde do corpo. Cuide do corpo e procure médico se o sintoma continuar.'
  },
  5: {
    positiveSpiritual:
      '5ª Caída (Vitória e Demanda) em Cara (Espiritual): a proteção está de pé e vigilante. Alimente a tronqueira com o padê de confirmação para manter adversários ocultos afastados.',
    positiveMaterial:
      '5ª Caída (Vitória e Demanda) em Coroa (Material): vitória concreta em disputa judicial, comercial ou territorial. Firme o ponto com ordem e firmeza para confirmar sua posição sobre os concorrentes.',
    negativeSpiritual:
      '5ª Caída (Vitória e Demanda) em Cara (Espiritual): alerta de demanda ou inveja na oposição, sem confirmar sozinho feitiço ou trabalho enviado. A leitura não autoriza retaliação nem devolução de carga contra alguém; confirmação e decisão cabem ao Tata.',
    negativeMaterial:
      '5ª Caída (Vitória e Demanda) em Coroa (Material): alerta para disputa ou oposição concreta, de gente e de fato. Confirme os fatos e proteja seus direitos por meios adequados; não presuma perseguição ou traição.'
  },
  6: {
    positiveSpiritual:
      '6ª Caída (Destino e Caminhos) em Cara (Espiritual): os caminhos estão abertos na guarda da estrada. Entregue a firmeza agradecendo pela condução segura dos próximos passos.',
    positiveMaterial:
      '6ª Caída (Destino e Caminhos) em Coroa (Material): caminho material aberto para mudança, viagem, contrato e trabalho maior. Passe ao lado da firmeza pedindo passo firme e resultado bom.',
    negativeSpiritual:
      '6ª Caída (Destino e Caminhos) em Cara (Espiritual): incerteza ou obstáculo nos caminhos, com raiz no fundamento. A caída não identifica a causa sozinha; confirme nas demais peças do jogo.',
    negativeMaterial:
      '6ª Caída (Destino e Caminhos) em Coroa (Material): cautela com decisões, mudanças e compromissos. Confira as condições concretas antes de assumir um caminho.'
  },
  7: {
    positiveSpiritual:
      '7ª Caída (Ancestralidade e Coroa) em Cara (Espiritual): ligação com os Bakulu/Ypykuéra e confirmação do Exu e da Pombagira de raiz. Apresente a firmeza saudando a coroa e a memória dos antepassados.',
    positiveMaterial:
      '7ª Caída (Ancestralidade e Coroa) em Coroa (Material): a força ancestral sustenta casa, bem guardado e dignidade da família. Firme a oferenda aos guardiões de raiz para manter a linhagem protegida e estável.',
    negativeSpiritual:
      '7ª Caída (Ancestralidade e Coroa) em Cara (Espiritual): atenção à ancestralidade e à raiz da questão. Não confirma cobrança, perturbação de morto ou afastamento dos guardiões sem confirmação no jogo.',
    negativeMaterial:
      '7ª Caída (Ancestralidade e Coroa) em Coroa (Material): pode apontar padrão de família que afeta casa, dinheiro e sustento. Observe a história e as condições atuais sem concluir que há maldição.'
  },
  8: {
    positiveSpiritual:
      '8ª Caída Extra (Exu Ancestral) em Cara (Espiritual): o Exu ancestral que acompanha a pessoa responde aberto na guarda espiritual. Confirme o nome dele na lista deste cruzamento e firme sua tronqueira com respeito e palavra.',
    positiveMaterial:
      '8ª Caída Extra (Exu Ancestral) em Coroa (Material): o Exu ancestral caminha aberto na vida prática, sustentando negócios, acordos e estrada. Confirme o Exu neste cruzamento e cumpra o que prometeu.',
    negativeSpiritual:
      '8ª Caída Extra (Exu Ancestral) em Cara (Espiritual): o Exu ancestral acusa demanda ou falta de firmeza na porta antes de liberar passagem. Confirme qual Exu está à frente e faça a limpeza conduzida pelo Tata.',
    negativeMaterial:
      '8ª Caída Extra (Exu Ancestral) em Coroa (Material): trava material, acordo quebrado ou palavra em aberto cobrada pelo Exu que acompanha a pessoa. Confirme o Exu deste cruzamento e corrija o fato concreto.'
  },
  9: {
    positiveSpiritual:
      '9ª Caída Extra (Pombagira Ancestral) em Cara (Espiritual): a Pombagira ancestral que acompanha a pessoa responde firme na guarda afetiva e energética. Confirme o nome dela na lista deste cruzamento e sustente postura.',
    positiveMaterial:
      '9ª Caída Extra (Pombagira Ancestral) em Coroa (Material): a Pombagira ancestral abre brilho pessoal, atração madura e sustentação material. Confirme a Pombagira neste cruzamento e guarde sigilo sobre conquistas.',
    negativeSpiritual:
      '9ª Caída Extra (Pombagira Ancestral) em Cara (Espiritual): a Pombagira ancestral acusa inveja, olho grande ou desgaste de laço afetivo sobre a coroa. Confirme qual Pombagira está à frente e faça a limpeza indicada pelo Tata.',
    negativeMaterial:
      '9ª Caída Extra (Pombagira Ancestral) em Coroa (Material): vínculo desgastado, ilusão ou exposição desnecessária cobrada pela Pombagira que acompanha a pessoa. Confirme a Pombagira e corte o que drena sua força.'
  }
};

export function getMacumbaFundamentoForCast(
  cast: CastResult,
  chosenEntityName?: string,
  chosenEntityFreeEdit = false
): MacumbaFundamento {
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
  // Nome escolhido só entra se estiver nas possibilidades do
  // cruzamento atual (regra antiga), ou se for edição livre do Tata
  // explicitamente marcada.
  // Nome velho de outro cruzamento, sem a marca, é descartado.
  const resolvedChosen = resolveChosenEntityForCast(cast, chosenEntityName, chosenEntityFreeEdit);
  const activeEntity = resolvedChosen.entity;

  const exuGuard = entitiesInfo.ancestralEntities.exuAncestral;
  const pombaGuard = entitiesInfo.ancestralEntities.pombagiraAncestral;

  // Combine herbs from the matched entity + kingdom authentic correspondences
  const herbSet = new Set<string>();
  if (activeEntity?.herbs) activeEntity.herbs.forEach(h => herbSet.add(h));
  if (cast.fallNumber !== 9 && exuGuard?.herbs) exuGuard.herbs.forEach(h => herbSet.add(h));
  if (cast.fallNumber !== 8 && pombaGuard?.herbs) pombaGuard.herbs.forEach(h => herbSet.add(h));
  const fallbackHerbs = isPositive ? originBase.defaultHerbsPositive : originBase.defaultHerbsNegative;
  fallbackHerbs.forEach(h => herbSet.add(h));
  const ervasRecommendadas = Array.from(herbSet).slice(0, 6);

  const tipoOperacao = isPositive
    ? 'Firmeza de confirmação e sustentação (+)'
    : 'Trabalho de limpeza e descarrego (−)';

  const subtituloOperacao = isPositive
    ? `Maioral positivo (+) • Moeda em ${isSpiritual ? 'Cara (raiz no fundamento)' : 'Coroa (raiz no fato concreto)'} — Firmeza para confirmar e sustentar em ${originKingdom.name}${activeEntity ? ` com ${activeEntity.name}` : ''}.`
    : `Maioral negativo (−) • Moeda em ${isSpiritual ? 'Cara (raiz no fundamento)' : 'Coroa (raiz no fato concreto)'} — Limpeza, descarrego e virada do ponto em ${originKingdom.name}.`;

  const localDeEntrega =
    originKey === targetKey
      ? `${originBase.territorio} (Matriz Pura em ${originKingdom.name}).`
      : `Arriar em ${originBase.territorio} (${originKingdom.name}), direcionando a frente da entrega para ${targetKingdom.name}.`;

  const padeEMaterial = isPositive ? originBase.positivePade : originBase.negativeMacumba;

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
    padeEMaterial,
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
  customGuardians?: {
    exuAncestral?: string;
    pombagiraAncestral?: string;
    /** Nomes já resolvidos pela fonte única da raiz (dois jogos). */
    resolvedFromRootGames?: boolean;
    exuFreeEdit?: boolean;
    pombagiraFreeEdit?: boolean;
    /** true só na escolha manual do Tata: nome vale como confirmado por ele. Sem isso, é só a ponte mais próxima a confirmar jogando. */
    exuConfirmedByTata?: boolean;
    pombagiraConfirmedByTata?: boolean;
    /** Cruzamento efetivo de cada jogo da raiz (origem × direção). */
    exuCrossingLabel?: string;
    pombagiraCrossingLabel?: string;
    fromExtraCaidas?: boolean;
  }
): CrossedTableSynthesis | null {
  const main7 = [...(caidas || [])]
    .filter((c) => c.fallNumber >= 1 && c.fallNumber <= 7)
    .sort((a, b) => a.fallNumber - b.fallNumber);
  if (main7.length < 7) return null;

  const c1 = main7[0]; // 1ª Personalidade / Cabeça
  const c2 = main7[1]; // 2ª Amor
  const c3 = main7[2]; // 3ª Trabalho / Ouro
  const c4 = main7[3]; // 4ª Saúde / Corpo
  const c5 = main7[4]; // 5ª Demandas / Guerra
  const c6 = main7[5]; // 6ª Futuro / Destino
  const c7 = main7[6]; // 7ª Ancestralidade / Raiz

  const posCount = main7.filter(c => c.maioral === 'positive').length;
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
    overallVerdictSummary = `Maioria positiva: a mesa abre caminho e o trabalho é sustentar a conduta que abriu, sem abrir frente que o jogo não mostrou. ${posCount === 7 ? 'Todas as caídas responderam positivas; nenhum trabalho de limpeza indicado nesta mesa.' : `Onde fechou (${negCount} caída(s)), trabalho de limpeza feito pelo Tata e correção do fato concreto antes de passo novo naquela área.`}`;
  } else if (posCount >= 3) {
    overallVerdictTitle = `Mesa em disputa (${posCount} positivas × ${negCount} negativas)`;
    overallVerdictSummary = `Há abertura e trava ao mesmo tempo (${negCount} negativa(s)): parte da vida anda e parte cobra correção. Ordem certa: trabalho de limpeza onde fechou, feito pelo Tata, junto de corrigir o fato concreto daquela área; só depois passo novo. Área aberta não se gasta tentando compensar área fechada.`;
  } else {
    overallVerdictTitle = `Mesa com bloqueios (${negCount}/7 negativas)`;
    overallVerdictSummary = `Predominam os alertas: a mesa manda parar, limpar e corrigir antes de qualquer passo novo. Primeiro trabalho de limpeza onde fechou, feito pelo Tata, e correção do fato concreto em cada área; pedir abertura agora, com a trava de pé, só aumenta o prejuízo.`;
  }

  // 2. Cruzamento 1ª Caída (Cabeça) × 5ª Caída (Demanda)
  let headVsDemandDiagnosis = {
    title: 'Cabeça (1ª Caída) × Demanda (5ª Caída)',
    badge: '',
    analysis: ''
  };

  const k1Dir = oracleKingdoms[c1.tridentDirection] || k1;
  const k5Dir = oracleKingdoms[c5.tridentDirection] || k5;
  const k1DirLabel = k1.id === k1Dir.id ? k1.name : `${k1.name} → ${k1Dir.name}`;
  const k5DirLabel = k5.id === k5Dir.id ? k5.name : `${k5.name} → ${k5Dir.name}`;

  if (c1.maioral === 'negative' && c5.maioral === 'positive') {
    headVsDemandDiagnosis.badge = 'ALERTA NA 1ª CAÍDA';
    headVsDemandDiagnosis.analysis = `A 1ª caída está negativa (${k1DirLabel}): ${c1NegativeReading || 'leia o Maioral (−) deste cruzamento junto da moeda.'} A 5ª está positiva (${k5DirLabel}).`;
  } else if (c1.maioral === 'positive' && c5.maioral === 'negative') {
    headVsDemandDiagnosis.badge = 'ALERTA NA 5ª CAÍDA';
    headVsDemandDiagnosis.analysis = `A cabeça está positiva (${k1DirLabel}), mas a 5ª caída está negativa (${k5DirLabel}) (${isCoinSpiritual(c5.coin) ? 'raiz no fundamento: demanda ou inveja' : 'raiz no fato concreto: gente e disputa'}). É demanda/oposição nessa área, e pede trabalho de limpeza.`;
  } else if (c1.maioral === 'negative' && c5.maioral === 'negative') {
    headVsDemandDiagnosis.badge = 'ALERTA NA 1ª E NA 5ª';
    headVsDemandDiagnosis.analysis = `Cabeça e demanda estão negativas (${k1DirLabel} e ${k5DirLabel}): a pessoa decide mal justamente onde está exposta, e o inimigo encontra brecha na própria conduta. Comece pela limpeza da 5ª caída, feita pelo Tata, corte acesso de quem já provou deslealdade e guarde prova; depois cuide da 1ª. Não avance nem responda provocação com a proteção baixa.`;
  } else {
    headVsDemandDiagnosis.badge = 'GUARDA FIRME';
    headVsDemandDiagnosis.analysis = `Cabeça e defesa positivas (${k1DirLabel} e ${k5DirLabel}): a pessoa enxerga o passo do outro antes e a guarda segura a passagem. Mantenha sigilo sobre plano e ganho, sustente a palavra e não abra disputa à toa; guarda firme se perde por exposição, não por falta de força.`;
  }

  // 3. Cruzamento 4ª Caída (Saúde/Corpo) × 5ª Caída (Demanda)
  let bodyAndHealthDiagnosis = {
    title: 'Corpo e saúde (4ª Caída × 5ª Caída)',
    analysis: ''
  };

  if (c4.maioral === 'negative' && c5.maioral === 'negative') {
    bodyAndHealthDiagnosis.analysis = `A 4ª e a 5ª caídas estão fechadas: o problema já aparece no corpo (${getOriginKingdom(c4).name}; ${isCoinSpiritual(c4.coin) ? 'cansaço, sono ruim ou sensação de peso' : 'corpo gasto e força caindo'}). Trabalho de limpeza e cuidado com a saúde, com médico se o sintoma continuar.`;
  } else if (c4.maioral === 'negative') {
    bodyAndHealthDiagnosis.analysis = `A 4ª caída está negativa no ${getOriginKingdom(c4).name} (${isCoinSpiritual(c4.coin) ? 'peso e cansaço' : 'desgaste físico'}). Descanso, cuidado com a saúde e trabalho de limpeza.`;
  } else if (c5.maioral === 'negative') {
    bodyAndHealthDiagnosis.analysis = `A 4ª caída está positiva no ${getOriginKingdom(c4).name}: o corpo responde ao cuidado e a força volta. Mas a 5ª está fechada no ${getOriginKingdom(c5).name}: demanda ativa cobra limpeza antes que o peso caia no corpo. Sustente sono, comida e horário certos, siga o tratamento e limpe a demanda.`;
  } else {
    bodyAndHealthDiagnosis.analysis = `A 4ª caída está positiva no ${getOriginKingdom(c4).name} e a 5ª também responde a favor no ${getOriginKingdom(c5).name}: corpo e guarda firmes. Sustente sono, comida e horário certos e siga exame e tratamento até o fim.`;
  }

  // 4. Cruzamento 2ª Caída (Amor) × 3ª Caída (Ouro/Trabalho)
  let loveAndGoldDiagnosis = {
    title: 'Amor (2ª Caída) × Dinheiro e trabalho (3ª Caída)',
    analysis: ''
  };

  if (c2.maioral === 'negative' && c3.maioral === 'negative') {
    loveAndGoldDiagnosis.analysis = `Amor e dinheiro estão fechados (${getOriginKingdom(c2).name} e ${getOriginKingdom(c3).name}). Briga e mágoa em casa pesam no bolso: quem dorme mal e briga todo dia trabalha mal, gasta mal e decide mal. Limpe os dois lados antes de decidir.`;
  } else if (c2.maioral === 'negative' && c3.maioral === 'positive') {
    loveAndGoldDiagnosis.analysis = `O dinheiro está aberto no ${getOriginKingdom(c3).name}, mas o amor está fechado no ${getOriginKingdom(c2).name}. Não deixe briga de casal comer o que o trabalho está rendendo: acerte a conversa em casa e guarde o dinheiro que entrar.`;
  } else if (c2.maioral === 'positive' && c3.maioral === 'negative') {
    loveAndGoldDiagnosis.analysis = `O amor está aberto no ${getOriginKingdom(c2).name} e sustenta a pessoa, mas o dinheiro está fechado no ${getOriginKingdom(c3).name}. Acerte conta, dívida e acordo com patrão ou cliente antes de passo novo.`;
  } else {
    loveAndGoldDiagnosis.analysis = `Amor e dinheiro abertos (${getOriginKingdom(c2).name} e ${getOriginKingdom(c3).name}). Hora boa para fechar acordo, cobrar o que devem e decidir junto de quem está do seu lado — sem gastar por conta.`;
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

  // Guardião customizado só vale se veio resolvido da fonte única da
  // raiz (dois jogos), se estiver nas possibilidades da 7ª, ou se for edição
  // livre explicitamente marcada. Nome velho sem marca é descartado.
  const guardianNameValido = (
    nome: string | undefined,
    type: 'exu' | 'pombagira',
    freeEdit: boolean | undefined
  ): string => {
    const trimmed = (nome || '').trim();
    if (!trimmed) return '';
    if (customGuardians?.resolvedFromRootGames || freeEdit) return trimmed;
    return isNameInBridge(
      trimmed,
      c7Entities.primaryKingdomKey,
      c7Entities.crossedKingdomKey,
      type
    )
      ? trimmed
      : '';
  };
  const usesExtra = Boolean(
    customGuardians?.fromExtraCaidas ||
      caidas.some((c) => c.fallNumber === 8 || c.fallNumber === 9)
  );
  const resolvedExuName =
    guardianNameValido(customGuardians?.exuAncestral, 'exu', customGuardians?.exuFreeEdit) ||
    c7Entities.ancestralEntities.exuAncestral?.name ||
    (usesExtra ? 'Exu a confirmar na 8ª caída' : 'Exu a confirmar no 1º jogo');
  const resolvedPombagiraName =
    guardianNameValido(
      customGuardians?.pombagiraAncestral,
      'pombagira',
      customGuardians?.pombagiraFreeEdit
    ) ||
    c7Entities.ancestralEntities.pombagiraAncestral?.name ||
    (usesExtra ? 'Pombagira a confirmar na 9ª caída' : 'Pombagira a confirmar no 2º jogo');
  const exuNomeRotulado = customGuardians?.exuConfirmedByTata
    ? `${nomeComRotuloEdicaoLivre(resolvedExuName, customGuardians?.exuFreeEdit)} (Exu confirmado pelo Tata)`
    : `${resolvedExuName} (${usesExtra ? 'Exu sugerido na 8ª caída, a confirmar pelo Tata' : 'Exu mais próximo do cruzamento, a confirmar no 1º jogo'})`;
  const pombagiraNomeRotulado = customGuardians?.pombagiraConfirmedByTata
    ? `${nomeComRotuloEdicaoLivre(resolvedPombagiraName, customGuardians?.pombagiraFreeEdit)} (Pombagira confirmada pelo Tata)`
    : `${resolvedPombagiraName} (${usesExtra ? 'Pombagira sugerida na 9ª caída, a confirmar pelo Tata' : 'Pombagira mais próxima do cruzamento, a confirmar no 2º jogo'})`;
  const guardiansNames = `${exuNomeRotulado} e ${pombagiraNomeRotulado}`;
  const rootGamesAnnouncement = [
    customGuardians?.exuCrossingLabel?.trim()
      ? `${usesExtra ? '8ª Caída (Exu)' : '1º jogo (Exu)'}: ${customGuardians.exuCrossingLabel.trim()}`
      : '',
    customGuardians?.pombagiraCrossingLabel?.trim()
      ? `${usesExtra ? '9ª Caída (Pombagira)' : '2º jogo (Pombagira)'}: ${customGuardians.pombagiraCrossingLabel.trim()}`
      : '',
  ]
    .filter(Boolean)
    .join('; ');

  if (sameRootAsHead && sameRootAsDestiny) {
    ancestralCrownEcho.analysis = rootGamesAnnouncement
      ? `A linhagem liga a raiz à cabeça e ao destino. Possibilidades mais próximas/confirmações: ${guardiansNames}. ${rootGamesAnnouncement}. A 7ª caída repete o ${k1.name} da 1ª e o ${k6.name} da 6ª. ${c7.maioral === 'positive' ? 'Linhagem sustentando a coroa.' : 'Pendência da família para acertar.'}`
      : `A linhagem liga a raiz à cabeça e ao destino. Possibilidades mais próximas/confirmações: ${guardiansNames}. A 7ª caída em ${k7.name} para ${k7Target.name} repete o ${k1.name} da 1ª e o ${k6.name} da 6ª. ${c7.maioral === 'positive' ? 'Linhagem sustentando a coroa.' : 'Pendência da família para acertar.'}`;
  } else if (sameRootAsHead) {
    ancestralCrownEcho.analysis = rootGamesAnnouncement
      ? `A raiz repete o Reino da cabeça: a linhagem sustenta mente e decisões. Possibilidades mais próximas/confirmações: ${guardiansNames}. ${rootGamesAnnouncement}; 1ª em ${k1.name}. ${c7.maioral === 'positive' ? 'Cabeça clara sustentada pela linhagem.' : 'Limpe a dor e pare de repetir o padrão herdado.'}`
      : `A raiz repete o Reino da cabeça: a linhagem sustenta mente e decisões. Possibilidades mais próximas/confirmações: ${guardiansNames}. 7ª em ${k7.name} para ${k7Target.name}; 1ª em ${k1.name}. ${c7.maioral === 'positive' ? 'Cabeça clara sustentada pela linhagem.' : 'Limpe a dor e pare de repetir o padrão herdado.'}`;
  } else if (sameRootAsDestiny) {
    ancestralCrownEcho.analysis = rootGamesAnnouncement
      ? `A raiz repete o Reino do destino: a linhagem acompanha os próximos passos. Possibilidades mais próximas/confirmações: ${guardiansNames}. ${rootGamesAnnouncement}; 6ª em ${k6.name}. Hora de corrigir o rumo.`
      : `A raiz repete o Reino do destino: a linhagem acompanha os próximos passos. Possibilidades mais próximas/confirmações: ${guardiansNames}. 7ª em ${k7.name} para ${k7Target.name}; 6ª em ${k6.name}. Hora de corrigir o rumo.`;
  } else {
    ancestralCrownEcho.analysis = rootGamesAnnouncement
      ? `${usesExtra ? 'Entidades ancestrais pelas caídas extras' : 'Linhagem pelos dois jogos'} — ${rootGamesAnnouncement}. Possibilidades mais próximas/confirmações: ${guardiansNames}. ${c7.maioral === 'positive' ? 'Ancestrais sustentando a coroa.' : 'Pendência de família para resolver.'}`
      : `Linhagem em ${k7.name} para ${k7Target.name}. Possibilidades mais próximas/confirmações: ${guardiansNames}. ${c7.maioral === 'positive' ? 'Ancestrais sustentando a coroa.' : 'Pendência de família para resolver.'}`;
  }

  // 6. Ordem de Prioridade Litúrgica (3 Passos)
  const priorityOrder: { step: number; title: string; instruction: string }[] = [];

  if (c5.maioral === 'negative' || c4.maioral === 'negative') {
    priorityOrder.push({
      step: 1,
      title: '1º passo — Limpeza (demanda/corpo)',
      instruction: `Antes de pedir amor, dinheiro ou viagem, trabalho de limpeza na ${c5.maioral === 'negative' ? `5ª caída (${k5.name})` : `4ª caída (${getOriginKingdom(c4).name})`}, feito pelo Tata. Primeiro tira o peso, depois avança.`
    });
  } else {
    priorityOrder.push({
      step: 1,
      title: '1º passo — Sustentar a guarda',
      instruction: `Com a 5ª caída positiva no ${k5.name}, a guarda está de pé: mantenha sigilo, não exponha planos e sustente o que abriu.`
    });
  }

  if (c7.maioral === 'negative') {
    priorityOrder.push({
      step: 2,
      title: '2º passo — Cuidar da raiz ancestral (7ª Caída)',
      instruction: `A 7ª caída respondeu negativa no ${k7.name}: cuidar da linhagem com trabalho de limpeza feito pelo Tata, reconhecer a pendência da família e parar de repetir o padrão. ${usesExtra ? 'A descoberta das entidades se confirma na 8ª caída (Exu Ancestral) e na 9ª caída (Pombagira Ancestral).' : 'Quem são os ancestrais se confirma jogando de novo: 1º jogo confirma quem é o Exu. 2º jogo confirma quem é a Pombagira.'}`
    });
  } else {
    priorityOrder.push({
      step: 2,
      title: usesExtra
        ? '2º passo — Confirmar entidades ancestrais (8ª e 9ª Caídas)'
        : '2º passo — Confirmar quem são os ancestrais (7ª Caída — dois jogos)',
      instruction: rootGamesAnnouncement
        ? `Linhagem sustentando — ${rootGamesAnnouncement}: honrar a linhagem e sustentar a coroa sem repetir a dor de quem veio antes, firmando casa, sustento e nome. ${usesExtra ? '8ª caída aponta o Exu e 9ª caída aponta a Pombagira.' : '1º jogo confirma quem é o Exu. 2º jogo confirma quem é a Pombagira.'}`
        : `Linhagem sustentando no cruzamento ${k7.name} para ${k7Target.name}: honrar a linhagem e sustentar a coroa sem repetir a dor de quem veio antes, firmando casa, sustento e nome.`
    });
  }

  const materialOrLoveNeg = c3.maioral === 'negative' ? c3 : c2.maioral === 'negative' ? c2 : c6;
  const targetCaidaNum = materialOrLoveNeg.fallNumber;
  const targetArea = getCaidaDefinition(targetCaidaNum).theme || 'área da caída';
  const targetCaidaKingdom = getOriginKingdom(materialOrLoveNeg);

  priorityOrder.push({
    step: 3,
    title: `3º passo — Agir na área (${targetCaidaNum}ª Caída — ${targetCaidaKingdom.name})`,
    instruction:
      materialOrLoveNeg.maioral === 'negative'
        ? `Com a limpeza feita, agir na ${targetCaidaNum}ª caída (${targetCaidaKingdom.name}) para destravar ${targetArea}: corrigir o fato concreto que o jogo apontou.`
        : `Agir na ${targetCaidaNum}ª caída (${targetCaidaKingdom.name}) para movimentar ${targetArea} e confirmar o resultado com passo concreto.`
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

/**
 * Consulta inteira em texto (WhatsApp/PDF), na ordem do Tata
 * (2026-12-29): abre praticamente na 1ª caída — personalidade, quem a
 * pessoa é e como está. Nada de veredito, método ou sinal explicado
 * antes da leitura: uma linha de cabeçalho do jogo e direto na caída.
 * Síntese curta só no fim, depois das 7 caídas e do recado dos
 * ancestrais. Cada informação aparece uma vez, no lugar dela.
 */
export function formatSinteseFinalText(
  synthesis: CrossedTableSynthesis,
  casts: CastResult[] = []
): string[] {
  const fechadas = casts.filter((c) => c.maioral === 'negative');
  const abertas = casts.filter((c) => c.maioral === 'positive');
  const nomeCaida = (c: CastResult) => getCaidaDefinition(c.fallNumber).theme || `${c.fallNumber}ª caída`;
  const hasExtras = casts.some((c) => c.fallNumber >= 8);
  const passos: string[] = [];
  if (fechadas.length)
    passos.push(
      `1º — Trabalho de limpeza, feito pelo Tata, e correção do fato concreto em: ${fechadas.map(nomeCaida).join('; ')}.`
    );
  if (abertas.length)
    passos.push(
      `${passos.length + 1}º — Sustentar o que abriu em: ${abertas.map(nomeCaida).join('; ')}, sem gastar área aberta tentando compensar área fechada.`
    );
  passos.push(
    hasExtras
      ? `${passos.length + 1}º — Firmar e zelar pelos ancestrais descobertos na 8ª caída (Exu) e na 9ª caída (Pombagira).`
      : `${passos.length + 1}º — Confirmar quem são os ancestrais jogando de novo: 1º jogo o Exu, 2º jogo a Pombagira.`
  );
  return juntarBlocosDeTexto([
    [DIVISORIA_DESTAQUE, '*SÍNTESE DA MESA*', DIVISORIA_DESTAQUE],
    formatarBlocoDeTexto(
      synthesis.overallVerdictTitle.toUpperCase(),
      synthesis.overallVerdictSummary
    ),
    ['*ORDEM DOS PRÓXIMOS PASSOS*', ...passos],
  ]);
}

export function formatFullConsultationText(
  casts: CastResult[],
  options: { titulo?: string; ancestry?: SeventhCaidaAncestry | null; guardioes?: Record<number, string> } = {}
): string[] {
  const ordenados = [...casts].sort((a, b) => a.fallNumber - b.fallNumber);
  const hasExtras = ordenados.some((c) => c.fallNumber >= 8);
  const linhas: string[] = [
    `*${options.titulo || (hasExtras ? 'CONSULTA DAS 7 CAÍDAS + ENTIDADES ANCESTRAIS (8ª E 9ª CAÍDAS)' : 'CONSULTA DAS 7 CAÍDAS — ORÁCULO DE QUIMBANDA')}*`,
    `*Tata Quimbanda Andyrá — Família Ka'auna*`,
  ];
  const cruzamentosVistos = new Map<string, number>();
  for (const cast of ordenados) {
    const definition = getCaidaDefinition(cast.fallNumber);
    const reading = buildCaidaReading(cast);
    const castLinha = isAllCowriesClosed(cast)
      ? `Todos os búzios fechados, tridente ${reading.directionName}, ${reading.maioralLabel.toLowerCase()}, ${reading.coinLabel.toLowerCase()}`
      : `${cast.openCowries} búzio(s) ${reading.originName}, tridente ${reading.directionName}, ${reading.maioralLabel.toLowerCase()}, ${reading.coinLabel.toLowerCase()}`;
    const chaveCruzamento = `${reading.originName}→${reading.directionName}`;
    const caidaAnterior = cast.fallNumber <= 7 ? cruzamentosVistos.get(chaveCruzamento) : undefined;
    let linhasLeitura = formatCaidaReadingText(reading);
    if (caidaAnterior) {
      // Mesmo cruzamento de caída anterior: fundamento e entidades
      // viram referência curta, sem apagar perguntas nem leitura.
      const idxFund = linhasLeitura.findIndex((l) => l.startsWith('*FUNDAMENTO'));
      if (idxFund >= 0) {
        let fimFund = idxFund + 1;
        while (
          fimFund < linhasLeitura.length &&
          !linhasLeitura[fimFund].startsWith('*PERGUNTAS') &&
          linhasLeitura[fimFund] !== DIVISORIA_DESTAQUE
        ) {
          fimFund++;
        }
        linhasLeitura = [
          ...linhasLeitura.slice(0, idxFund),
          `*FUNDAMENTO DO CRUZAMENTO:* o mesmo da ${caidaAnterior}ª caída, mesmo cruzamento.`,
          '',
          ...linhasLeitura.slice(fimFund),
        ];
      }
      const idxEntidades = linhasLeitura.findIndex((l) =>
        l.startsWith('*ENTIDADES POSSÍVEIS')
      );
      if (idxEntidades >= 0) {
        linhasLeitura = [
          ...linhasLeitura.slice(0, idxEntidades),
          `*ENTIDADES POSSÍVEIS:* as mesmas da ${caidaAnterior}ª caída, mesmo cruzamento ${chaveCruzamento}.`,
        ];
      }
    } else if (cast.fallNumber <= 7) {
      cruzamentosVistos.set(chaveCruzamento, cast.fallNumber);
    }
    linhas.push(
      '',
      DIVISORIA_DESTAQUE,
      `*${definition.title.toUpperCase()}*`,
      `*${castLinha}*`,
      DIVISORIA_DESTAQUE,
      '',
      ...linhasLeitura,
      ...(options.guardioes?.[cast.fallNumber]
        ? [
            '',
            `*${cast.fallNumber === 8 ? 'Exu Ancestral identificado nesta caída' : cast.fallNumber === 9 ? 'Pombagira Ancestral identificada nesta caída' : 'Guardião escolhido nesta caída'}:* ${options.guardioes[cast.fallNumber]}`,
          ]
        : [])
    );
    if (cast.fallNumber === 7) {
      const ancestry = options.ancestry || buildSeventhCaidaAncestry(cast);
      linhas.push('', ...formatSeventhCaidaAncestryText(ancestry));
    }
  }
  if (ordenados.length >= 7) {
    const synthesis = generateCrossedTableSynthesis(ordenados);
    if (synthesis) linhas.push('', ...formatSinteseFinalText(synthesis, ordenados));
  }
  // Importante uma vez só: frase longa já dita numa caída não volta
  // em outra (fundamento, previsão, confirmação repetidos saem).
  const frasesVistas = new Set<string>();
  return linhas
    .map((linha) => {
      if (!linha || linha.startsWith('*') || linha.startsWith('━') || linha.includes(' — Exus:'))
        return linha;
      const frases = linha.split(/(?<=[.!?])\s+/).filter((frase) => {
        const chave = frase.trim().toLowerCase();
        if (chave.length < 60) return true;
        if (frasesVistas.has(chave)) return false;
        frasesVistas.add(chave);
        return true;
      });
      return frases.join(' ');
    })
    .filter((linha, i, arr) => linha !== '' || arr[i - 1] !== '');
}
