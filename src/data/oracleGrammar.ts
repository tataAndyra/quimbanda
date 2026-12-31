import {
  DIRECTIONAL_CROSSINGS_PART_A,
  type DirectionalCrossing,
  type OracleKingdomKey,
} from './oracleCrossingsA';
import { DIRECTIONAL_CROSSINGS_PART_B } from './oracleCrossingsB';

export type { DirectionalCrossing, OracleKingdomKey };

export const DIRECTIONAL_CROSSINGS_49: DirectionalCrossing[] = [
  ...DIRECTIONAL_CROSSINGS_PART_A,
  ...DIRECTIONAL_CROSSINGS_PART_B,
];

const CROSSING_MAP: Map<string, DirectionalCrossing> = new Map(
  DIRECTIONAL_CROSSINGS_49.map((item) => [`${item.origin}::${item.direction}`, item])
);

export function getDirectionalCrossing(
  origin: OracleKingdomKey,
  direction: OracleKingdomKey
): DirectionalCrossing {
  return (
    CROSSING_MAP.get(`${origin}::${direction}`) ||
    CROSSING_MAP.get(`${origin}::${origin}`) ||
    DIRECTIONAL_CROSSINGS_49[0]
  );
}

export interface Caida1HeadProfile {
  coreStyle: string;
  strength: string;
  blindSpot: string;
  underPressurePos: string;
  underPressureNeg: string;
  caraAnchor: string;
  coroaAnchor: string;
}

export interface ReinoOracularNucleo {
  key: OracleKingdomKey;
  number: number;
  name: string;
  shortName: string;
  keyword: string;
  phraseKey: string;
  fundamentalQuestion: string;
  positiveEssence: string;
  negativeEssence: string;
  goldenRule: string;
  caida1Profile: Caida1HeadProfile;
}

export const REINO_ORACULAR_NUCLEO: Record<OracleKingdomKey, ReinoOracularNucleo> = {
  encruzilhada: {
    key: 'encruzilhada',
    number: 1,
    name: 'Reino das Encruzilhadas',
    shortName: 'Encruzilhadas',
    keyword: 'DIREÇÃO',
    phraseKey: 'Existe um caminho a escolher.',
    fundamentalQuestion: 'Que caminhos existem e qual será escolhido?',
    positiveEssence: 'Abertura, movimento, oportunidade real e decisão que destrava.',
    negativeEssence: 'Indecisão, dispersão, dúvida paralisante e escolhas contraditórias.',
    goldenRule: 'Encruzilhada sozinha não significa separação nem feitiço; aponta que há opções na mesa e falta definição.',
    caida1Profile: {
      coreStyle: 'Cabeça estratégica, rápida de raciocínio e ligada ao movimento da rua; enxerga alternativas onde os outros só veem muro.',
      strength: 'Capacidade rara de negociar, improvisar saídas e abrir portas por iniciativa própria e boa leitura de oportunidade.',
      blindSpot: 'Quando quer manter todas as opções abertas ao mesmo tempo, espalha força, muda de rota cedo demais e enfraquece a própria palavra.',
      underPressurePos: 'Sob pressão, mantém cabeça fria para trocar de estratégia sem travar e acha a brecha prática mais rápida.',
      underPressureNeg: 'Sob pressão, entra em dúvida acelerada: fala mais do que executa, promete sem medir entrega e adia a escolha que resolveria o impasse.',
      caraAnchor: 'Na cabeça (Cara / Ku-Mpemba): mente muito sensível a encruzilhadas espirituais; quando a guarda está limpa, intuição e sonhos mostram o rumo antes do fato.',
      coroaAnchor: 'Na conduta (Coroa / Ku-Nseke): o caráter dessa cabeça se mede pela palavra cumprida, foco em uma frente por vez e acordo fechado com clareza.',
    },
  },
  cruzeiro: {
    key: 'cruzeiro',
    number: 2,
    name: 'Reino dos Cruzeiros',
    shortName: 'Cruzeiros',
    keyword: 'TRAVESSIA',
    phraseKey: 'Existe uma travessia a vencer.',
    fundamentalQuestion: 'O que precisa ser atravessado para passar ao outro lado?',
    positiveEssence: 'Superação, guarda firme no limite, passagem protegida e vitória após prova.',
    negativeEssence: 'Bloqueio frontal, peso nas costas, conflito de limites e estagnação no meio da ponte.',
    goldenRule: 'Cruzeiro raramente fala de conforto fácil: quase sempre diz que existe solução, mas exige passar por uma prova ou acerto de limite.',
    caida1Profile: {
      coreStyle: 'Cabeça de sentinela, reta e protetora; não negocia o que considera justo, sustenta responsabilidade e segura os seus na hora dura.',
      strength: 'Fibra moral, disciplina sob pressão, lealdade inabalável e autoridade natural para impor respeito sem precisar gritar.',
      blindSpot: 'Tende a carregar fardos que não são seus, endurecer o coração para não parecer fraca e confundir defesa com isolamento armado.',
      underPressurePos: 'Sob pressão, cresce em postura e firmeza: enfrenta o obstáculo de frente, organiza limites e conduz a passagem até o fim.',
      underPressureNeg: 'Sob pressão, trava numa guerra de orgulho: rejeita ajuda, remói injustiça e fica presa no conflito sem fechar a travessia.',
      caraAnchor: 'Na cabeça (Cara / Ku-Mpemba): cabeça de forte guarda ancestral no portão; quando fecha, acusa peso imediato nos ombros e cobrança de firmeza espiritual.',
      coroaAnchor: 'Na conduta (Coroa / Ku-Nseke): prova quem é no cumprimento de deveres, prazos, papéis e na coragem de dizer não ao que invade seu limite.',
    },
  },
  matas: {
    key: 'matas',
    number: 3,
    name: 'Reino das Matas',
    shortName: 'Matas',
    keyword: 'CRESCIMENTO',
    phraseKey: 'Existe algo crescendo, sendo curado ou sendo trabalhado.',
    fundamentalQuestion: 'O que está criando raiz no silêncio e o que pede cuidado ou exame?',
    positiveEssence: 'Cura, regeneração física, saber de ofício, vitalidade e prosperidade construída com raiz.',
    negativeEssence: 'Desgaste oculto, problema enraizado, silêncio pesado, erro em terreno desconhecido ou demanda escondida.',
    goldenRule: 'Regra de Ouro: Matas (−) NÃO significa automaticamente feitiço feito. Folha e raiz servem tanto para cura e ofício quanto para feitiçaria — demanda só se afirma quando sustentada pelo conjunto da caída.',
    caida1Profile: {
      coreStyle: 'Cabeça reservada, observadora e prática; mede o terreno antes de pisar, fala o necessário e confia mais no que vê fazer do que em discurso.',
      strength: 'Senso apurado de autossuficiência, paciência de construir patrimônio devagar e fidelidade instintiva a quem conquista sua confiança.',
      blindSpot: 'Guarda mágoas, dores e segredos em silêncio por tempo demais até que o desgaste vire rancor fechado ou desconfiança cega.',
      underPressurePos: 'Sob pressão, recua para pensar, poupa energia e responde com trabalho concreto e discrição até recompor o terreno.',
      underPressureNeg: 'Sob pressão, fecha-se em silêncio punitivo, alimenta ciúme ou suspeita oculta e tenta sustentar tudo sozinha até esgotar o corpo.',
      caraAnchor: 'Na cabeça (Cara / Ku-Mpemba): cabeça ligada às forças vivas da terra e da folha; acusa rápido no corpo e no sono qualquer ambiente carregado ou olho invejoso.',
      coroaAnchor: 'Na conduta (Coroa / Ku-Nseke): sustenta-se na disciplina diária do ofício, no cuidado real com saúde e rotina e na proteção discreta dos próprios ganhos.',
    },
  },
  cemiterio: {
    key: 'cemiterio',
    number: 4,
    name: 'Reino da Kalunga Pequena (Cemitério)',
    shortName: 'Kalunga Pequena',
    keyword: 'ENCERRAMENTO',
    phraseKey: 'Existe algo que precisa terminar ou se transformar.',
    fundamentalQuestion: 'O que já acabou pelos fatos e precisa ser encerrado para abrir lugar ao vivo?',
    positiveEssence: 'Corte definitivo do que não presta, limpeza radical, libertação de peso e reconstrução sobre verdade nua.',
    negativeEssence: 'Estagnação, apego ao que já morreu, desgaste frio, tristeza acumulada ou insistência que só gera perda.',
    goldenRule: 'Regra de Ouro: Kalunga Pequena no jogo quase nunca fala de morte física. Fala de encerramento de fase, desapego necessário e limpeza profunda do que já apodreceu.',
    caida1Profile: {
      coreStyle: 'Cabeça sóbria, seca e sem ilusão: não se compra com elogio fácil, enxerga a raiz nua dos fatos e prefere verdade dura a consolo falso.',
      strength: 'Coragem incomum de encerrar ciclos esgotados, lucidez nas crises graves e capacidade de recomeçar do zero quando tudo parece perdido.',
      blindSpot: 'Pode endurecer demais após decepções ou permanecer presa em silêncio e tristeza por não aceitar soltar o que já terminou.',
      underPressurePos: 'Sob pressão, fica ainda mais fria e cirúrgica: corta excessos, elimina o que suga força e organiza a própria reconstrução.',
      underPressureNeg: 'Sob pressão, paralisa no desgaste: perde o gosto pela rotina, rumina perdas passadas e mantém de pé estruturas mortas por teimosia.',
      caraAnchor: 'Na cabeça (Cara / Ku-Mpemba): cabeça de corte e limpeza na Kalunga; quando fecha, indica peso denso, esgotamento espiritual ou necessidade de desmanche.',
      coroaAnchor: 'Na conduta (Coroa / Ku-Nseke): exige cortar dívidas, hábitos nocivos e relações acabadas de forma definitiva, sem manter porta encostada.',
    },
  },
  almas: {
    key: 'almas',
    number: 5,
    name: 'Reino das Almas',
    shortName: 'Almas',
    keyword: 'MEMÓRIA',
    phraseKey: 'Existe uma emoção, memória ou questão antiga atuando.',
    fundamentalQuestion: 'O que do passado continua sentado na mesa de hoje?',
    positiveEssence: 'Sabedoria adquirida, reconciliação emocional, sensibilidade apurada e amparo direto dos ancestrais.',
    negativeEssence: 'Apego ao passado, mágoa não digerida, culpa, repetição de padrões familiares e exaustão emocional.',
    goldenRule: 'Almas não significam automaticamente espírito obsessor ou morto encostado: na maioria das consultas falam primeiro de sentimento profundo, memória, saudade e história antiga.',
    caida1Profile: {
      coreStyle: 'Cabeça sensível, profunda e atenta às entrelinhas humanas; lembra de tudo que viveu e percebe intenções pelo tom e pelo silêncio.',
      strength: 'Empatia verdadeira, sabedoria emocional madura, fidelidade afetiva e escuta intuitiva afiada antes mesmo dos fatos acontecerem.',
      blindSpot: 'Carrega dores antigas e culpas da família como se fossem suas, decidindo hoje com medo de repetir feridas de ontem.',
      underPressurePos: 'Sob pressão, usa a experiência acumulada para acalmar conflitos e proteger quem ama sem perder lucidez.',
      underPressureNeg: 'Sob pressão, recolhe-se na nostalgia ou no ressentimento: rumina o passado, aceita chantagem emocional e atrasa decisões necessárias.',
      caraAnchor: 'Na cabeça (Cara / Ku-Mpemba): cabeça muito aberta à voz dos Bakulu e aos avisos de sonho; absorve cargas de ambiente se descuidar da própria guarda.',
      coroaAnchor: 'Na conduta (Coroa / Ku-Nseke): precisa separar fatos reais do presente de comparações antigas e organizar com clareza os vínculos com a família.',
    },
  },
  lira: {
    key: 'lira',
    number: 6,
    name: 'Reino da Lira',
    shortName: 'Lira',
    keyword: 'MAGNETISMO',
    phraseKey: 'Existe comunicação, magnetismo, negociação ou desejo em movimento.',
    fundamentalQuestion: 'Onde está o brilho, a negociação, o desejo ou a ilusão nesta questão?',
    positiveEssence: 'Carisma, poder de persuasão, vendas, prosperidade circulando, desejo vivo e brilho social.',
    negativeEssence: 'Vaidade cega, conversa enganosa, sedução sem compromisso, gasto por aparência e golpe.',
    goldenRule: 'Lira forte no amor aponta desejo, atração e magnetismo em alta — não garante automaticamente casamento nem fidelidade eterna sem o sustento da polaridade e da Moeda.',
    caida1Profile: {
      coreStyle: 'Cabeça expressiva, magnética e sociável; sabe ler ambientes, usar a palavra certa e transformar presença e imagem em abertura de portas.',
      strength: 'Talento comercial, poder de convencimento, alegria contagiante e facilidade natural para atrair pessoas, clientes e oportunidades.',
      blindSpot: 'Vulnerabilidade à vaidade e à aprovação alheia: corre risco de prometer além do que entrega ou gastar energia mantendo aparência.',
      underPressurePos: 'Sob pressão, negocia com elegância, vira o clima a favor pela diplomacia e encontra aliados influentes.',
      underPressureNeg: 'Sob pressão, dispersa-se em vaidade, fugas de prazer ou gastos impulsivos para anestesiar insegurança e conflito.',
      caraAnchor: 'Na cabeça (Cara / Ku-Mpemba): magnetismo espiritual intenso na rua; quando fecha, chama inveja direta de olho grande e intrigas sobre o nome.',
      coroaAnchor: 'Na conduta (Coroa / Ku-Nseke): amadurece quando alinha o brilho da fala a contratos escritos, controle financeiro e compromisso cumprido.',
    },
  },
  praia: {
    key: 'praia',
    number: 7,
    name: 'Reino da Kalunga Grande (Praia)',
    shortName: 'Kalunga Grande',
    keyword: 'FLUXO',
    phraseKey: 'Existe fluxo, mudança, expansão e circulação.',
    fundamentalQuestion: 'O que está em movimento, mudando de maré ou pedindo ancoragem?',
    positiveEssence: 'Expansão, circulação abundante de bens, viagem, limpeza profunda e renovação do horizonte.',
    negativeEssence: 'Instabilidade, oscilação constante de humor ou renda, ansiedade, dispersão e vida sem âncora.',
    goldenRule: 'Kalunga Grande mostra fronteira e movimento: traz prosperidade e troca quando canalizada com reserva, mas vira desperdício e deriva se faltar direção.',
    caida1Profile: {
      coreStyle: 'Cabeça ampla, adaptável e avessa a cercas pequenas; enxerga longe, lida bem com novidades e precisa de movimento para render.',
      strength: 'Versatilidade, intuição fluida, facilidade com mercados distantes e coragem de recomeçar em cenários amplos.',
      blindSpot: 'Inconstância: empolga rápido com horizontes novos, mas cansa na manutenção diária e deixa pontas soltas sem reserva.',
      underPressurePos: 'Sob pressão, adapta o rumo com leveza sem quebrar e deixa a própria maré lavar o desgaste.',
      underPressureNeg: 'Sob pressão, entra em ansiedade dispersiva: muda de decisão com o humor do dia e espalha forças sem ancorar resultado.',
      caraAnchor: 'Na cabeça (Cara / Ku-Mpemba): mediunidade fluida ligada às águas e grandes marés; sonhos e pressentimentos avisam viradas com antecedência.',
      coroaAnchor: 'Na conduta (Coroa / Ku-Nseke): cresce de verdade quando cria rotina mínima, reserva financeira e compromisso firme para segurar a vazante.',
    },
  },
};

const AREA_GRAMMAR_LABEL: Record<number, string> = {
  1: 'na cabeça e no jeito de agir',
  2: 'na vida amorosa',
  3: 'no trabalho e no dinheiro',
  4: 'na saúde e na vitalidade',
  5: 'na defesa contra demandas e oposição',
  6: 'no rumo e nos caminhos adiante',
  7: 'na raiz e na linhagem ancestral',
  8: 'na descoberta do Exu ancestral que acompanha a pessoa',
  9: 'na descoberta da Pombagira ancestral que acompanha a pessoa',
};

/**
 * Monta a Frase Oracular Estrutural seguindo a gramática do método:
 * 1) Reino Regente (Palavra-chave) + 2) Maioral (+/−) + 3) Tridente (Reino Direcionador) + 4) Moeda (Cara/Coroa).
 */
export function composeOracularSentence(params: {
  fallNumber: number;
  originKey: OracleKingdomKey;
  directionKey: OracleKingdomKey;
  isPositive: boolean;
  isSpiritual: boolean;
  isClosed: boolean;
}): string {
  const { fallNumber, originKey, directionKey, isPositive, isSpiritual, isClosed } = params;
  const regenteKey = isClosed ? directionKey : originKey;
  const regente = REINO_ORACULAR_NUCLEO[regenteKey];
  const direcao = REINO_ORACULAR_NUCLEO[directionKey];
  const areaLabel = AREA_GRAMMAR_LABEL[fallNumber] || 'nesta caída';
  const planeLabel = isSpiritual
    ? 'no campo espiritual (Moeda Cara — Ku-Mpemba)'
    : 'no plano prático e material (Moeda Coroa — Ku-Nseke)';

  if (isClosed) {
    return `Todos os búzios brancos caíram fechados: nenhuma origem se abriu nos búzios, e o regente ${areaLabel} passa a ser ${direcao.name} (${direcao.keyword}). Com Maioral ${isPositive ? 'aberto (+)' : 'fechado (−)'} e atuação ${planeLabel}, ${isPositive ? 'a passagem sustenta o ajuste neste campo' : 'há trava direta pedindo correção imediata e limpeza feita pelo Tata'}.`;
  }

  if (originKey === directionKey) {
    return `${regente.name} (${regente.keyword}) governa sozinho ${areaLabel}, com Maioral ${isPositive ? 'aberto (+)' : 'fechado (−)'} e raiz ${planeLabel}: "${regente.phraseKey}" ${isPositive ? 'A força concentra no mesmo campo e sustenta o avanço direto.' : 'A trava concentra no mesmo ponto e cobra correção firme antes de avançar.'}`;
  }

  return `${regente.shortName} (${regente.keyword}) conduz para ${direcao.shortName} (${direcao.keyword}) ${areaLabel}, sob Maioral ${isPositive ? 'aberto (+)' : 'fechado (−)'} e ${planeLabel}.`;
}

/**
 * Aplica as Regras de Ouro anti-clichê do oráculo conforme a combinação e polaridade.
 */
export function getGoldenRuleReminder(
  originKey: OracleKingdomKey,
  directionKey: OracleKingdomKey,
  isPositive: boolean,
  fallNumber: number
): string {
  const has = (k: OracleKingdomKey) => originKey === k || directionKey === k;

  if (has('matas') && has('cemiterio')) {
    return 'Regra de Ouro (Matas × Kalunga Pequena): não leia automaticamente como feitiço ou demanda mortal. Mostra algo oculto, cansado ou doente pedindo corte pela raiz, cura séria e encerramento de ciclo.';
  }

  if (has('cemiterio') && has('almas')) {
    return 'Regra de Ouro (Kalunga Pequena × Almas): não significa espírito obsessor automático. Aponta antes de tudo apego emocional ao passado, luto não encerrado ou história antiga que pede ponto final para liberar o presente.';
  }

  if (has('matas') && !isPositive) {
    return 'Regra de Ouro (Matas fechadas): não conclua feitiço feito apenas porque Matas fechou. Veja a caída inteira — muitas vezes o recado aponta desgaste do corpo, terreno comercial errado, ciúme escondido ou falta de preparo antes da demanda espiritual.';
  }

  if (has('encruzilhada') && has('lira') && fallNumber === 2) {
    return 'Regra de Ouro (Encruzilhadas × Lira no Amor): atração, conversa e movimento estão fortes, mas paquera e desejo não garantem compromisso automático sem definição clara dos dois.';
  }

  if (originKey === 'encruzilhada' && directionKey === 'encruzilhada' && !isPositive) {
    return 'Regra de Ouro (Encruzilhada fechada): não significa separação nem demanda por si só — aponta excesso de frentes abertas, indecisão e falta de escolha firme.';
  }

  return '';
}
