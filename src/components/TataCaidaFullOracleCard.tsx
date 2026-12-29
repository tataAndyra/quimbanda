import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  BookOpen,
  Search,
  ChevronDown,
  ChevronUp,
  Edit3,
  RotateCw,
} from 'lucide-react';
import { FlamingSevenStar } from './FlamingSevenStar';
import {
  oracleKingdoms,
  caidasDefinitions,
  CastResult,
  getEntitiesForCast,
  isCoinSpiritual,
  getKingdomCombinationByKeys,
  getMacumbaFundamentoForCast,
  isAllCowriesClosed,
  getAllClosedCaidaMeaning,
  getOriginKingdom,
} from '../data/oracle';
import { kingdoms } from '../data/kingdoms';
import { entities as allCatalogEntities } from '../data/entities';
import { AncestralEntity } from '../types';
import {
  generateCompleteCaidaExamination,
  CAIDA_FOUR_STATE_MATRIX,
} from '../data/tataMasterCodex';
import { getTataPrescriptionForCaida } from '../data/tataPrescriptions';
import { KingdomCaidaBlockGrid } from './KingdomCaidaBlockGrid';

const LOVE_STATUS_LENSES = [
  {
    label: 'Solteiro(a)',
    guidance:
      'A leitura descreve disponibilidade, padrões e abertura. Uma aproximação só se torna vínculo com tempo, reciprocidade e escolha mútua.',
  },
  {
    label: 'Paquera ou conhecendo alguém',
    guidance:
      'Observe reciprocidade, clareza e coerência entre fala e atitude. Química, sozinha, não confirma compromisso.',
  },
  {
    label: 'Namoro, união ou casamento',
    guidance:
      'Observe a presença, o cuidado, o diálogo e a troca real entre as duas pessoas.',
  },
  {
    label: 'Separação, ex ou retorno',
    guidance:
      'Diferencie saudade e passado de intenção recíproca e mudança concreta.',
  },
] as const;

export interface TataCaidaFullOracleCardProps {
  cast: CastResult;
  stepNumber: number;
  chosenEntityName?: string;
  customAncestralExu?: string;
  customAncestralPombagira?: string;
  onSelectGuardian?: (entityName: string, entity?: AncestralEntity) => void;
  onUpdateAncestralExu?: (name: string) => void;
  onUpdateAncestralPombagira?: (name: string) => void;
  step7ExuEntities?: AncestralEntity[];
  step7PombagiraEntities?: AncestralEntity[];
  step7ExuCrossingLabel?: string;
  step7PombagiraCrossingLabel?: string;
  step7ExuPrimaryKingdomKey?: string;
  step7ExuDirectionKingdomKey?: string;
  step7PombagiraPrimaryKingdomKey?: string;
  step7PombagiraDirectionKingdomKey?: string;
  step7ExuSuggestedName?: string;
  step7PombagiraSuggestedName?: string;
}

export const TataCaidaFullOracleCard: React.FC<TataCaidaFullOracleCardProps> = ({
  cast,
  stepNumber,
  chosenEntityName,
  customAncestralExu,
  customAncestralPombagira,
  onSelectGuardian,
  onUpdateAncestralExu,
  onUpdateAncestralPombagira,
  step7ExuEntities,
  step7PombagiraEntities,
  step7ExuCrossingLabel,
  step7PombagiraCrossingLabel,
  step7ExuPrimaryKingdomKey,
  step7ExuDirectionKingdomKey,
  step7PombagiraPrimaryKingdomKey,
  step7PombagiraDirectionKingdomKey,
  step7ExuSuggestedName,
  step7PombagiraSuggestedName,
}) => {
  const [entityFilter, setEntityFilter] = useState<'all' | 'exu' | 'pombagira' | 'bridge'>('all');
  const [showFullCatalog, setShowFullCatalog] = useState<boolean>(false);
  const [expandedEntityId, setExpandedEntityId] = useState<string | null>(null);
  const [entitySearch, setEntitySearch] = useState<string>('');

  const idx = Math.max(0, Math.min(6, stepNumber - 1));
  const definition = caidasDefinitions[idx] || caidasDefinitions[0];
  const rulingKingdom = getOriginKingdom(cast);
  const directionKingdom = oracleKingdoms[cast.tridentDirection] || oracleKingdoms[1];
  const normalizedCast: CastResult = {
    ...cast,
    fallNumber: definition.id,
  };
  const entityResult = getEntitiesForCast(normalizedCast);
  const crossingTreaty = getKingdomCombinationByKeys(
    entityResult.primaryKingdomKey,
    entityResult.crossedKingdomKey
  );
  const isStep7 = definition.id === 7;
  const isPositive = cast.maioral === 'positive';
  const isSpiritual = isCoinSpiritual(cast.coin);
  const allCowriesClosed = isAllCowriesClosed(cast);

  const resolveAncestralEntity = (
    customName: string | undefined,
    fallback: AncestralEntity | null,
    defaultType: 'exu' | 'pombagira'
  ): AncestralEntity | null => {
    const trimmed = customName?.trim();
    if (!trimmed) return fallback;
    const matched = allCatalogEntities.find(
      (e) => e.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (matched) return matched;
    return {
      id: `custom-${defaultType}-${trimmed.toLowerCase().replace(/\s+/g, '-')}`,
      name: trimmed,
      type: defaultType,
      primaryKingdom: rulingKingdom.id,
      secondaryKingdoms: [directionKingdom.id],
      meaning: fallback?.meaning || `Guardião confirmado pelo Oráculo no ${rulingKingdom.name}`,
      beverage: fallback?.beverage || 'Cachaça',
      smoke: fallback?.smoke || (defaultType === 'exu' ? 'Charuto' : 'Cigarrilha'),
      offerings: fallback?.offerings || `Padê tradicional de fundamento do ${rulingKingdom.name}`,
      herbs: fallback?.herbs || ['Arruda', 'Guiné', 'Aroeira'],
      description:
        fallback?.description ||
        `Ancestral confirmado diretamente pelo Oráculo na mesa do Tata sob a regência do ${rulingKingdom.name} cruzado com ${directionKingdom.name}.`,
      personalityArchetype: fallback?.personalityArchetype,
      ancestralRootRole: fallback?.ancestralRootRole,
      oracleVoice: fallback?.oracleVoice,
    };
  };

  const exuRegente = resolveAncestralEntity(
    customAncestralExu,
    entityResult.ancestralEntities.exuAncestral,
    'exu'
  );
  const pombagiraRegente = resolveAncestralEntity(
    customAncestralPombagira,
    entityResult.ancestralEntities.pombagiraAncestral,
    'pombagira'
  );

  const allCatalogExus = allCatalogEntities.filter((e) => e.type === 'exu');
  const allCatalogPombagiras = allCatalogEntities.filter((e) => e.type === 'pombagira');

  let thematicGuidance = '';
  let actionRecommendation = '';
  let spiritualCounsel = '';

  if (definition.id === 1) {
    const personalityBase = crossingTreaty?.personalityImpact || rulingKingdom.essence;
    if (isPositive) {
      thematicGuidance = `${personalityBase} Sob a concordância de Maioral (+), o consulente manifesta o polo luminoso do ${rulingKingdom.name}: mente lúcida, pulso de comando e capacidade estratégica para governar o próprio destino na instância ${isSpiritual ? 'Espiritual/Intuitiva (Moeda Cara)' : 'Material/Executiva (Moeda Coroa)'}.`;
      actionRecommendation = `Assuma a dianteira das decisões sem hesitar. O Tridente apontado para o ${directionKingdom.name} confirma que sua postura firme abrirá portas imediatas. ${crossingTreaty ? crossingTreaty.positive : ''}`;
      spiritualCounsel = `Sustente o eixo mental com vela firme aos guardiões e sigilo sobre seus passos. ${exuRegente?.oracleVoice ? `Voz de ${exuRegente.name}: "${exuRegente.oracleVoice}"` : rulingKingdom.spiritual}`;
    } else {
      thematicGuidance = `${personalityBase} Com o Búzio Negro fechado (Maioral −), há alerta sobre a sombra psíquica do ${rulingKingdom.name}: sobrecarga mental, reatividade ou dispersão de força vital na esfera ${isSpiritual ? 'Psíquica/Espiritual (Moeda Cara)' : 'Cotidiana/Material (Moeda Coroa)'}.`;
      actionRecommendation = `Contenha impulsos, suspenda confrontos precipitados e blinde seus pensamentos contra interferências externas. ${crossingTreaty ? crossingTreaty.tension : 'Recolha-se estrategicamente antes de dar o próximo passo.'}`;
      spiritualCounsel = `Realize banho de descarrego das ervas do ${rulingKingdom.name} e firme a guarda antes de agir. ${pombagiraRegente?.oracleVoice ? `Voz de ${pombagiraRegente.name}: "${pombagiraRegente.oracleVoice}"` : rulingKingdom.spiritual}`;
    }
  } else if (definition.id === 2) {
    if (isPositive) {
      thematicGuidance = `${rulingKingdom.lovePositive} ${crossingTreaty ? `No cruzamento (${crossingTreaty.title}): ${crossingTreaty.love}` : ''}`;
      actionRecommendation = `Favorece alianças leais, magnetismo pessoal e resolução franca de pendências afetivas. O vetor do ${directionKingdom.name} consolida a química e a reciprocidade.`;
      spiritualCounsel = `Firmatura de harmonização e atração na força de ${pombagiraRegente?.name || 'Pombagira'}, honrando o respeito próprio acima de qualquer submissão.`;
    } else {
      thematicGuidance = `${rulingKingdom.loveNegative} ${crossingTreaty ? `No cruzamento (${crossingTreaty.title}): ${crossingTreaty.love}` : ''}`;
      actionRecommendation = `Corte jogos emocionais, ciúmes corrosivos, dependências ou laços já esgotados. Observe os fatos concretos e não promessas vazias.`;
      spiritualCounsel = `Limpeza afetiva, corte da sujeira de demanda no amor e fortalecimento do amor-próprio com ${pombagiraRegente?.name || 'a Guardiã do Cruzamento'}.`;
    }
  } else if (definition.id === 3) {
    if (isPositive) {
      thematicGuidance = `${rulingKingdom.workPositive} ${crossingTreaty ? `Na equação material (${crossingTreaty.formula}): ${crossingTreaty.financial}` : ''}`;
      actionRecommendation = `Momento propício para fechar negócios, cobrar valores devidos, expandir comércio e posicionar-se com autoridade profissional rumo ao ${directionKingdom.name}.`;
      spiritualCounsel = `Firmatura de movimento e fartura na tronqueira com ${exuRegente?.name || 'Exu de Ouro'} (${exuRegente?.offerings || 'Padê ritual e moedas correntes'}).`;
    } else {
      thematicGuidance = `${rulingKingdom.workNegative} ${crossingTreaty ? `Alerta material no cruzamento: ${crossingTreaty.financial}` : ''}`;
      actionRecommendation = `Feche vazamentos financeiros, suspenda sociedades duvidosas e proteja seu capital contra inveja ou golpes no ambiente de trabalho.`;
      spiritualCounsel = `Descarrego de trancamento financeiro e abertura de caminhos materiais na regência do ${rulingKingdom.name} com ${exuRegente?.name || 'Exu Guardião'}.`;
    }
  } else if (definition.id === 4) {
    if (isPositive) {
      thematicGuidance = `Escudo vital íntegro e boa resposta de recuperação sob o axé do ${rulingKingdom.name}. A corrente do ${directionKingdom.name} sustenta a resistência física e anímica.`;
      actionRecommendation = `Preserve o vigor com disciplina corporal, sono reparador, contato com a natureza e afastamento de ambientes vampirizadores.`;
      spiritualCounsel = `Banho de folhas de conservação e firmeza de proteção com ${exuRegente?.herbs?.join(', ') || 'ervas sagradas do reino'}.`;
    } else {
      thematicGuidance = `Alerta para drenagem bioenergética, somatização no ponto de tensão do ${rulingKingdom.name} ou sujeira de demanda pegada no corpo (${isSpiritual ? 'origem espiritual' : 'origem física/estresse material'}).`;
      actionRecommendation = `Priorize o cuidado médico e físico imediato aliado ao recolhimento estratégico. Corte o contato com focos de exaustão e conflito.`;
      spiritualCounsel = `Sacudimento e banho de descarrego profundo com ${exuRegente?.herbs?.join(', ') || 'Guiné, Arruda e Aroeira'}, firmando ponto de guarda na Kalunga/Matas.`;
    }
  } else if (definition.id === 5) {
    if (isPositive) {
      thematicGuidance = `Soberania de guarda: os sentinelas do ${rulingKingdom.name} cruzados com o ${directionKingdom.name} neutralizam emboscadas e garantem superioridade estratégica sobre adversários.`;
      actionRecommendation = `Mantenha o silêncio de guerra: quem mostra o jogo antes da hora entrega a vitória. Avance com frieza e precisão.`;
      spiritualCounsel = `Reforço de ponto firmado a ${exuRegente?.name || 'Exu'} e ${pombagiraRegente?.name || 'Pombagira'} em agradecimento pela blindagem ativa.`;
    } else {
      thematicGuidance = `Demanda ativa, olho-gordo focado ou quizila espiritual detectada no eixo ${rulingKingdom.name} × ${directionKingdom.name} (${isSpiritual ? 'feitiço, demanda no invisível ou cobrança espiritual' : 'traição, boicote humano ou intriga material'}).`;
      actionRecommendation = `Tranque sua intimidade a sete chaves, vigie quem frequenta sua casa ou negócios e corte imediatamente laços com traidores.`;
      spiritualCounsel = `Quebra de demanda imediata, reversão de feitiço e assentamento de defesa com ${exuRegente?.name || 'Exu Guardião'} (${exuRegente?.offerings || 'Padê de dendê e pimenta'}).`;
    }
  } else if (definition.id === 6) {
    if (isPositive) {
      thematicGuidance = `Estrada real destrancada: o fluxo sai do ${rulingKingdom.name} e encontra realização plena no ${directionKingdom.name}. Ciclo de ascensão e colheita madura.`;
      actionRecommendation = `Atravesse a porteira que se abre sem olhar para trás. O momento exige coragem de expansão e compromisso com o novo ciclo.`;
      spiritualCounsel = `Oferenda de confirmação de caminhos na força de ${exuRegente?.name || 'Exu'} para selar a travessia vitoriosa.`;
    } else {
      thematicGuidance = `Encruzilhada de provação no eixo ${rulingKingdom.name} × ${directionKingdom.name}: insistir em velhos hábitos ou atalhos ilusórios causará atraso e repetição de ciclo.`;
      actionRecommendation = `Mude a rota e a estratégia antes de avançar. Descarte o que já morreu para que o caminho novo possa responder.`;
      spiritualCounsel = `Firmatura de clareza e destrancamento de encruzilhada com ${exuRegente?.name || 'Exu'} e ${pombagiraRegente?.name || 'Pombagira'}.`;
    }
  } else {
    const ancestralBase = crossingTreaty?.ancestralImpact || rulingKingdom.spiritual;
    if (isPositive) {
      thematicGuidance = `${ancestralBase} Com Maioral Aberto (+), a linhagem ancestral e os Guardiões de Raiz (${exuRegente?.name || 'Exu'} e ${pombagiraRegente?.name || 'Pombagira'}) estão em plena aliança com a coroa do consulente na instância ${isSpiritual ? 'Sacerdotal e Mediúnica (Moeda Cara)' : 'Patrimonial e Familiar (Moeda Coroa)'}.`;
      actionRecommendation = `Assuma sua herança espiritual sem medo: sua intuição, sua força de comando e sua resistência vêm de quem caminhou antes de você. ${exuRegente?.ancestralRootRole ? `Papel de ${exuRegente.name} na sua coroa: ${exuRegente.ancestralRootRole}` : ''}`;
      spiritualCounsel = `Firmeza de honra à Raiz Ancestral no ${rulingKingdom.name} (${exuRegente?.offerings || 'Vela, padê, bebida e fumo'}). ${pombagiraRegente?.oracleVoice ? `Sentença de ${pombagiraRegente.name}: "${pombagiraRegente.oracleVoice}"` : ''}`;
    } else {
      thematicGuidance = `${ancestralBase} Com Maioral Fechado (−), a 7ª Caída aponta cobrança de fundamento, afastamento da própria raiz ou repetição da dívida de sangue ou cobrança dos antepassados não resolvidos (${isSpiritual ? 'chamado aos ancestrais ignorado ou quizila de raiz (Moeda Cara)' : 'padrão hereditário de perdas, conflitos ou escassez (Moeda Coroa)'}).`;
      actionRecommendation = `Interrompa imediatamente a repetição das dores dos seus antepassados. Reconcilie-se com sua história e dê lugar de honra à sua proteção espiritual. ${pombagiraRegente?.ancestralRootRole ? `Atuação de ${pombagiraRegente.name} na sua linhagem: ${pombagiraRegente.ancestralRootRole}` : ''}`;
      spiritualCounsel = `Pacto de reconciliação e assentamento de força com ${exuRegente?.name || 'Exu de Raiz'} (${exuRegente?.offerings || 'Padê ritual'}) e ${pombagiraRegente?.name || 'Pombagira de Raiz'} (${pombagiraRegente?.offerings || 'Oferenda ritual'}) para pacificar a árvore ancestral.`;
    }
  }

  const kingdomObj = kingdoms.find((k) => k.id === rulingKingdom.id);
  const kingdomCaida = kingdomObj?.oracleCaidas7.find((c) => c.caidaNumber === definition.id);

  const primaryInsightTitle = kingdomCaida
    ? `Tratado da ${definition.title} • Regência: ${rulingKingdom.name}`
    : `Fundamento da ${definition.title} • ${rulingKingdom.name}:`;

  const macumba = getMacumbaFundamentoForCast(normalizedCast, chosenEntityName);
  const totalExam = generateCompleteCaidaExamination(
    normalizedCast,
    chosenEntityName
  );
  const practicalTiming = getTataPrescriptionForCaida(
    definition.id,
    definition.title,
    rulingKingdom.id,
    rulingKingdom.name,
    cast.maioral,
    cast.polarity,
    {
      directionKingdomKey: directionKingdom.id,
      directionKingdomName: directionKingdom.name,
      coinFace: isSpiritual ? 'cara' : 'coroa',
      chosenEntityName: totalExam.activeGuardian.name,
    }
  );
  const fourStates = CAIDA_FOUR_STATE_MATRIX[definition.id] || CAIDA_FOUR_STATE_MATRIX[1];
  const caidaItems = kingdomCaida?.items || [];
  const fallbackForecasts: Partial<Record<number, { positive: string; negative: string }>> = {
    1: {
      positive:
        'Com Maioral aberto, a escolha que hoje concentra sua energia tende a ganhar forma quando você define uma prioridade e conclui o que começou. Sustente o avanço sem dispersar força em caminhos incompatíveis.',
      negative:
        'Se indecisão e dispersão permanecerem, pendências podem se acumular e uma oportunidade perder o tempo certo. Reduza as opções e conclua um passo de cada vez para interromper esse ciclo.',
    },
    2: {
      positive:
        'Com reciprocidade, uma conversa franca tende a aproximar ou esclarecer o vínculo. Se palavras e atitudes não caminharem juntas, a relação pode ficar apenas na atração inicial.',
      negative:
        'Sem clareza e troca equilibrada, mal-entendidos tendem a se repetir e gerar afastamento. Observe atitudes concretas antes de insistir em promessas ou numa dinâmica que já causa desgaste.',
    },
    3: {
      positive:
        'Uma proposta, venda ou acordo pode evoluir quando preço, prazo e responsabilidades ficam claros. A iniciativa tende a trazer melhora gradual se houver planejamento e acompanhamento.',
      negative:
        'Se decisões financeiras forem tomadas sem conferir as condições, atrasos ou perdas podem crescer. Revise valores, prazos e compromissos antes de assumir novos custos.',
    },
    4: {
      positive:
        'Se os cuidados atuais forem mantidos, a tendência é preservar energia e atravessar a fase com mais equilíbrio. Observe o corpo e procure atendimento diante de sintomas persistentes.',
      negative:
        'Se os sinais de desgaste forem ignorados, o cansaço e o desequilíbrio podem aumentar. Priorize avaliação de saúde, descanso e redução da sobrecarga.',
    },
    5: {
      positive:
        'Com discrição e limites claros, a tendência é atravessar disputas sem ampliar o conflito e consolidar sua posição. Confirme acordos e avance com estratégia.',
      negative:
        'Se a tensão continuar sem limites, conflitos e prejuízos podem crescer. Confirme os fatos, proteja seus pertences e informações e procure apoio confiável.',
    },
    7: {
      positive:
        'Ao cuidar dos vínculos com sua história e manter os aprendizados que lhe fazem bem, a tendência é fortalecer o senso de pertencimento e interromper repetições antigas.',
      negative:
        'Se padrões familiares dolorosos forem ignorados, eles podem voltar a influenciar escolhas e relações. Reconheça o que se repete e busque apoio seguro para construir outra resposta.',
    },
    6: {
      positive:
        'Ao escolher uma rota e agir com constância, uma passagem ou mudança tende a se concretizar. A etapa nova ganha força quando as pendências anteriores são concluídas.',
      negative:
        'Se uma decisão continuar sendo adiada ou a mesma estratégia insistir em falhar, a barreira pode se repetir e atrasar a mudança. Revise o plano à luz dos fatos e escolha um próximo passo possível.',
    },
  };
  const fallbackForecast = fallbackForecasts[definition.id];
  const hasPositiveForecast = caidaItems.some(({ key }) =>
    /^previsão positiva$/i.test(key.trim())
  );
  const hasNegativeForecast = caidaItems.some(({ key }) =>
    /^previsão negativa$/i.test(key.trim())
  );
  const addedForecasts = fallbackForecast
    ? [
        ...(!hasPositiveForecast
          ? [{ key: 'Previsão Positiva', value: fallbackForecast.positive }]
          : []),
        ...(!hasNegativeForecast
          ? [{ key: 'Previsão Negativa', value: fallbackForecast.negative }]
          : []),
      ]
    : [];
  const displayedCaidaItems = [...caidaItems, ...addedForecasts];
  const activeStateReading = isPositive
    ? isSpiritual
      ? fourStates.plusCara
      : fourStates.plusCoroa
    : isSpiritual
      ? fourStates.minusCara
      : fourStates.minusCoroa;
  const activeCrossingReading = crossingTreaty
    ? isPositive
      ? crossingTreaty.positive
      : crossingTreaty.tension
    : '';
  const activeGuardianObservation = caidaItems.find(({ key }) => {
    const normalizedKey = key.toLowerCase();
    if (definition.id === 1 && (normalizedKey.includes('núcleo') || normalizedKey.includes('personalidade'))) {
      return true;
    }

    return isPositive
      ? normalizedKey.includes('positivo') ||
          normalizedKey.includes('maioral +') ||
          normalizedKey.includes('vitória')
      : normalizedKey.includes('negativo') ||
          normalizedKey.includes('maioral −') ||
          normalizedKey.includes('maioral -') ||
          normalizedKey.includes('derrota');
  })?.value || (isPositive ? kingdomCaida?.positive : kingdomCaida?.tension) || '';
  const coinImpactNote =
    !isPositive && isSpiritual
      ? 'Este resultado pede limpeza energética e reforço da proteção. O sinal indica atenção espiritual, mas não confirma sozinho feitiço nem uma causa específica.'
      : '';
  const practicalTheme =
    definition.id === 1
      ? 'sua energia e seu estado atual'
      : definition.id === 2
        ? 'seus vínculos afetivos'
        : definition.id === 3
          ? 'sua vida profissional e financeira'
          : definition.id === 4
            ? 'sua saúde e seu equilíbrio espiritual'
            : definition.id === 5
              ? 'sua proteção e suas disputas'
              : definition.id === 6
                ? 'seus caminhos e escolhas'
                : 'sua raiz ancestral';
  const practicalAction =
    definition.id === 1
          ? isPositive
            ? isSpiritual
                ? 'Fortaleça sua energia e use a sensibilidade para perceber o que precisa de atenção.'
                : 'Escolha uma prioridade, organize seus passos e conclua uma tarefa antes de abrir outra.'
            : isSpiritual
                ? 'Faça limpeza energética, reforce a proteção e estabilize o descanso e a rotina. O alerta não confirma sozinho feitiço ou uma causa específica.'
                : 'Reduza a dispersão, organize as pendências e conclua uma tarefa antes de assumir novos compromissos.'
          : isPositive
            ? isSpiritual
              ? `Fortaleça e proteja a energia que sustenta ${practicalTheme}.`
              : `Aproveite a abertura com uma ação concreta em ${practicalTheme} e acompanhe o resultado.`
            : isSpiritual
              ? `Faça limpeza energética e reforce a proteção de ${practicalTheme}. O alerta pede cuidado, mas não confirma sozinho feitiço ou uma causa específica.`
              : `Corrija primeiro o ponto prático que está travando ${practicalTheme}; evite assumir novos compromissos antes de esclarecer perdas ou atrasos.`;
  const guardianAdvice = caidaItems.find(({ key }) =>
      ['conselho', 'como vencer', 'o que pode mudar'].some((label) =>
        key.toLowerCase().includes(label)
      )
    )?.value || '';
  const practicalDays = practicalTiming.diaDaSemana
    .split('•')[0]
    .replace(/\s*\([^)]*\)/g, '')
    .trim();
  const practicalMoon =
    practicalTiming.faseDaLua.match(/^[^(:]+/)?.[0].trim() || practicalTiming.faseDaLua;
  const crossingExus = showFullCatalog
    ? allCatalogExus
    : (isStep7 && step7ExuEntities) || entityResult.crossingExus || [];
  const crossingPombagiras = showFullCatalog
    ? allCatalogPombagiras
    : (isStep7 && step7PombagiraEntities) || entityResult.crossingPombagiras || [];
  const allEntities = showFullCatalog
    ? allCatalogEntities
    : isStep7
    ? [...crossingExus, ...crossingPombagiras]
    : entityResult.allCrossingEntities || [];

  // Na 7ª Caída cada lado tem o seu próprio cruzamento (1º jogo = Exu, 2º jogo = Pombagira).
  const exuPrimaryKey = (isStep7 && step7ExuPrimaryKingdomKey) || entityResult.primaryKingdomKey;
  const exuDirectionKey = (isStep7 && step7ExuDirectionKingdomKey) || entityResult.crossedKingdomKey;
  const pombaPrimaryKey = (isStep7 && step7PombagiraPrimaryKingdomKey) || entityResult.primaryKingdomKey;
  const pombaDirectionKey = (isStep7 && step7PombagiraDirectionKingdomKey) || entityResult.crossedKingdomKey;
  const isDirectBridgeEntity = (ent: AncestralEntity) => {
    const pKey = ent.type === 'exu' ? exuPrimaryKey : pombaPrimaryKey;
    const cKey = ent.type === 'exu' ? exuDirectionKey : pombaDirectionKey;
    return (
      (ent.primaryKingdom === pKey && ent.secondaryKingdoms.includes(cKey)) ||
      (ent.primaryKingdom === cKey && ent.secondaryKingdoms.includes(pKey))
    );
  };
  const directBridgeCount = allEntities.filter(isDirectBridgeEntity).length;
  const normalizeText = (text: string) =>
    text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const displayedEntities = allEntities.filter((ent) => {
    if (entityFilter === 'exu' && ent.type !== 'exu') return false;
    if (entityFilter === 'pombagira' && ent.type !== 'pombagira') return false;
    if (entityFilter === 'bridge' && !isDirectBridgeEntity(ent)) return false;
    if (!entitySearch) return true;
    const q = normalizeText(entitySearch.trim());
    if (!q) return true;
    const hay = normalizeText(
      [
        ent.name,
        ent.meaning,
        ent.description,
        ent.primaryKingdom,
        ...ent.secondaryKingdoms,
        ent.beverage,
        ent.smoke,
        ent.offerings,
        ...ent.herbs,
      ].join(' ')
    );
    const tokens = q.split(/\s+/).filter((t) => t.length > 2);
    return tokens.length > 0 ? tokens.every((t) => hay.includes(t)) : hay.includes(q);
  });

  return (
    <div className="bg-zinc-950/90 border border-amber-500/30 rounded-2xl p-4 md:p-6 shadow-[0_0_25px_rgba(0,0,0,0.5)] space-y-5">
      {/* Header - Caída Num & Title */}
      <div className="flex flex-wrap md:flex-nowrap items-start md:items-center justify-between border-b border-zinc-800/60 pb-4 gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase bg-amber-950 text-amber-300 px-2.5 py-0.5 rounded border border-amber-800/60 font-bold">
              Caída {definition.id} de 7
            </span>
            <h3 className="text-xl md:text-2xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
              {definition.title}
            </h3>
          </div>
        </div>
      </div>

      {/* Dynamic Interpretation Blocks */}
      <div className="space-y-4">
        <section
          className={`rounded-2xl border p-4 md:p-5 space-y-4 ${
            isPositive
              ? 'bg-emerald-950/20 border-emerald-700/40'
              : 'bg-red-950/20 border-red-700/40'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-800/80 pb-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                Leitura integrada do jogo
              </span>
              <p className="text-sm text-stone-200 mt-1">
                {allCowriesClosed
                  ? `Todos os búzios fechados • reino regente do tridente: ${directionKingdom.name}`
                  : `${cast.openCowries} búzios abertos • ${rulingKingdom.name} → ${directionKingdom.name}`}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span
                className={`rounded-full border px-3 py-1 text-[11px] font-mono font-bold ${
                  isPositive
                    ? 'bg-emerald-950 text-emerald-200 border-emerald-700'
                    : 'bg-red-950 text-red-200 border-red-700'
                }`}
              >
                Maioral {isPositive ? '(+) aberto' : '(−) fechado'}
              </span>
              <span className="rounded-full border border-purple-800 bg-purple-950/50 px-3 py-1 text-[11px] font-mono text-purple-200">
                Moeda {isSpiritual ? 'Cara · Ku-Mpemba' : 'Coroa · Ku-Nseke'}
              </span>
              <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-[11px] font-mono text-stone-200">
                {totalExam.tridentGeometry.polarity}
              </span>
            </div>
          </div>

          <div className="space-y-5 divide-y divide-zinc-800/80">
            <section className="space-y-3">
              <h4 className="text-base md:text-lg font-bold text-amber-300">
                1. Blocos da caída
              </h4>
              <p className="text-sm md:text-base text-stone-100 leading-relaxed">
                <strong className="text-amber-200">Síntese desta combinação:</strong>{' '}
                {activeStateReading || totalExam.vereditoDireto}
              </p>
              <KingdomCaidaBlockGrid
                items={displayedCaidaItems}
                isPositive={isPositive}
                isSpiritual={isSpiritual}
              />
              {coinImpactNote && (
                <p className="text-sm text-stone-300 leading-relaxed">{coinImpactNote}</p>
              )}
              {allCowriesClosed && (
                <p className="text-sm text-amber-100/90 leading-relaxed rounded-xl border border-amber-700/40 bg-amber-950/30 p-3">
                  <strong className="text-amber-200">Todos os búzios fechados:</strong> nenhuma
                  origem abre; a leitura nasce no reino do tridente ({directionKingdom.name}).{' '}
                  {getAllClosedCaidaMeaning(definition.id, cast.maioral)}
                </p>
              )}
              {definition.id === 2 && (
                <div className="space-y-2 border-t border-zinc-800/80 pt-3">
                  <h5 className="text-sm font-bold uppercase tracking-wide text-rose-300">
                    Aplicação conforme o momento afetivo
                  </h5>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {LOVE_STATUS_LENSES.map((lens) => (
                      <article
                        key={lens.label}
                        className="rounded-lg border border-zinc-800 bg-black/40 p-3"
                      >
                        <h6 className="text-sm font-bold text-rose-200">{lens.label}</h6>
                        <p className="mt-1 text-sm leading-relaxed text-stone-300">
                          {lens.guidance}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {crossingTreaty && (
              <section className="space-y-2 pt-5">
                <h4 className="text-base md:text-lg font-bold text-amber-300">
                  2. Significado do cruzamento
                </h4>
                <p className="text-sm text-stone-200 leading-relaxed">
                  <strong className="text-amber-200">{crossingTreaty.title}</strong>
                  {` · ${rulingKingdom.name} → ${directionKingdom.name}`}
                  {crossingTreaty.formula ? ` · ${crossingTreaty.formula}` : ''}
                </p>
                <p className="text-sm md:text-base text-stone-300 leading-relaxed">
                  {crossingTreaty.summary}
                </p>
                {activeCrossingReading && (
                  <p className="text-sm md:text-base text-stone-200 leading-relaxed">
                    <strong className="text-amber-200">
                      {isPositive ? 'Com Maioral positivo:' : 'Com Maioral negativo:'}
                    </strong>{' '}
                    {activeCrossingReading}
                  </p>
                )}
              </section>
            )}

            <section className="space-y-2 pt-5">
              <h4 className="text-base md:text-lg font-bold text-amber-300">
                3. Visão do guardião para o Tata
              </h4>
              <p className="text-base text-stone-200">
                <strong className="text-amber-200">{totalExam.activeGuardian.name}</strong>
                {totalExam.activeGuardian.archetypeOrRoot
                  ? ` · ${totalExam.activeGuardian.archetypeOrRoot}`
                  : ''}
              </p>
              <p className="text-sm md:text-base text-stone-200 leading-relaxed">
                <strong className="text-amber-200">O que vê:</strong>{' '}
                {activeGuardianObservation}
              </p>
              {guardianAdvice && (
                <p className="text-sm md:text-base text-stone-200 leading-relaxed">
                  <strong className="text-emerald-300">Conselho:</strong> {guardianAdvice}
                </p>
              )}
              {totalExam.activeGuardian.oracleVoice && (
                <blockquote className="border-l-2 border-amber-500/60 pl-3 text-base text-amber-100 italic leading-relaxed">
                  Frase de força: “{totalExam.activeGuardian.oracleVoice}”
                </blockquote>
              )}
            </section>

            <section className="space-y-3 pt-5">
              <h4 className="text-base md:text-lg font-bold text-amber-300">4. Direção prática desta caída</h4>
              <p className="text-base text-stone-200">
                <strong className="text-amber-200">Ação:</strong> {practicalAction}
              </p>
              <p className="text-base text-stone-200 leading-relaxed">
                <strong className="text-amber-200">Ponto de força:</strong> {macumba.localDeEntrega}
              </p>
              <p className="text-sm text-stone-200 leading-relaxed">
                <strong className="text-purple-200">Quando:</strong>{' '}
                {practicalDays} · {practicalMoon}
              </p>
              {macumba.ervasRecommendadas.length > 0 && (
                <p className="text-sm text-stone-200 leading-relaxed">
                  <strong className="text-emerald-300">Ervas do fundamento:</strong>{' '}
                  {macumba.ervasRecommendadas.join(', ')}
                </p>
              )}
              <p className="text-sm text-stone-200 leading-relaxed">
                <strong className="text-emerald-300">Banho e defumação:</strong>{' '}
                {macumba.banhoEDefumacao}
              </p>
            </section>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-amber-800/40 bg-black/50 p-3">
            <img
              src={totalExam.ypykueraSeal.file}
              alt={`Selo ${totalExam.ypykueraSeal.name}`}
              className="h-16 w-16 shrink-0 rounded-lg bg-white p-1 object-contain"
            />
            <div>
              <h5 className="text-xs font-bold text-amber-300">Selo desta caída</h5>
              <p className="text-sm text-stone-100">
                {totalExam.ypykueraSeal.name} · Nº {totalExam.ypykueraSeal.number}
              </p>
              <p className="text-xs text-stone-300 mt-1">{totalExam.ypykueraSeal.subtitle}</p>
            </div>
          </div>
        </section>

      </div>

      {/* ENTIDADES QUE FALAM NO CRUZAMENTO — LISTA COMPLETA, ORGANIZADA PELO FUNDAMENTO E PESQUISÁVEL */}
      <section className="rounded-2xl border border-amber-500/30 bg-zinc-950/80 p-4 md:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 border-b border-zinc-800 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <FlamingSevenStar size={20} showBorder={false} />
              <h4 className="text-base md:text-lg font-serif font-bold text-amber-300">
                Entidades Que Falam no Cruzamento: {rulingKingdom.name} × {directionKingdom.name}
              </h4>
            </div>
            <p className="text-xs text-stone-400 mt-0.5 font-serif">
              Seletor de Exus e Pombagiras que respondem pela {definition.title}. Clique em
              qualquer Guardião para inspecionar e fixá-lo na ficha desta Caída.
            </p>
            {isStep7 && (
              <p className="text-[11px] text-stone-300 mt-2">
                <strong className="text-amber-200">7ª Caída — 1º jogo (Exu):</strong>{' '}
                {step7ExuCrossingLabel || rulingKingdom.name + ' × ' + directionKingdom.name}
                {'  ·  '}
                <strong className="text-amber-200">2º jogo (Pombagira):</strong>{' '}
                {step7PombagiraCrossingLabel || rulingKingdom.name + ' × ' + directionKingdom.name}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="text-[11px] font-mono text-amber-300 px-2.5 py-1 rounded-lg border border-amber-700/40 bg-amber-950/30">
              {displayedEntities.length} visíveis
            </span>
            <button
              type="button"
              onClick={() => setShowFullCatalog(!showFullCatalog)}
              className={'px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap ' + (
                showFullCatalog
                  ? 'bg-amber-600 text-black border-amber-300'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-amber-300 border-amber-500/40'
              )}
              title="Caso o oráculo responda em outro cruzamento, consulte todo o acervo"
            >
              {showFullCatalog ? 'Só do Cruzamento' : 'Ver Todo o Acervo (' + allCatalogEntities.length + ')'}
            </button>
          </div>
        </div>

        {/* PESQUISA POR NOME — LOCALIZA QUALQUER GUARDIÃO DA LISTA */}
        <div className="relative">
          <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={entitySearch}
            onChange={(e) => setEntitySearch(e.target.value)}
            placeholder="Escreva o nome do guardião (ex: Exu Morcego, Rainha dos Cruzeiros)..."
            className="w-full bg-black border border-zinc-800 rounded-xl pl-9 pr-9 py-2.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/60"
          />
          {entitySearch && (
            <button
              type="button"
              onClick={() => setEntitySearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-amber-300 cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>

        {/* FILTROS ORGANIZADOS PELO FUNDAMENTO DO CRUZAMENTO */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center bg-black p-1 rounded-xl border border-zinc-800">
            <button
              type="button"
              onClick={() => setEntityFilter('all')}
              className={'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ' + (
                entityFilter === 'all'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-stone-400 hover:text-stone-200'
              )}
            >
              Todos ({allEntities.length})
            </button>
            <button
              type="button"
              onClick={() => setEntityFilter('exu')}
              className={'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ' + (
                entityFilter === 'exu'
                  ? 'bg-red-950 text-red-200 border border-red-500/60'
                  : 'text-stone-400 hover:text-red-300'
              )}
            >
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
              Exus ({crossingExus.length})
            </button>
            <button
              type="button"
              onClick={() => setEntityFilter('pombagira')}
              className={'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ' + (
                entityFilter === 'pombagira'
                  ? 'bg-purple-950 text-purple-200 border border-purple-500/60'
                  : 'text-stone-400 hover:text-purple-300'
              )}
            >
              <span className="w-2 h-2 rounded-full bg-purple-500 inline-block" />
              Pombagiras ({crossingPombagiras.length})
            </button>
            <button
              type="button"
              onClick={() => setEntityFilter('bridge')}
              className={'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ' + (
                entityFilter === 'bridge'
                  ? 'bg-emerald-950 text-emerald-200 border border-emerald-500/60'
                  : 'text-stone-400 hover:text-emerald-300'
              )}
            >
              Pontes Diretas ({directBridgeCount})
            </button>
          </div>
          <span className="text-[10px] text-stone-500 font-mono">
            Ordem: pontes diretas → reino regente → reino cruzado → cruzamentos secundários
          </span>
        </div>

        {/* EDIÇÃO SACERDOTAL MANUAL — RECOLHIDA PARA NÃO POLUIR A LISTA */}
        {(onSelectGuardian || onUpdateAncestralExu || onUpdateAncestralPombagira) && (
          <details className="rounded-xl border border-amber-500/30 bg-black/60 p-3">
            <summary className="cursor-pointer text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
              <Edit3 className="w-3.5 h-3.5" />
              Edição sacerdotal manual (caso o oráculo responda diferente)
            </summary>
            <div className="pt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {onSelectGuardian && (
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-amber-300 uppercase block font-bold">
                    Guardião Principal na {definition.id}ª Caída:
                  </label>
                  <select
                    value={chosenEntityName || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      const found = allCatalogEntities.find((ent) => ent.name === val);
                      onSelectGuardian(val, found);
                    }}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-amber-200 focus:border-amber-500 outline-none"
                  >
                    <option value="">Automático do Cruzamento</option>
                    <optgroup label="Exus (Todo o Acervo)">
                      {allCatalogExus.map((e) => (
                        <option key={e.id} value={e.name}>
                          {e.name} ({e.primaryKingdom})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Pombagiras (Todo o Acervo)">
                      {allCatalogPombagiras.map((e) => (
                        <option key={e.id} value={e.name}>
                          {e.name} ({e.primaryKingdom})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  <input
                    type="text"
                    value={chosenEntityName || ''}
                    onChange={(e) => onSelectGuardian(e.target.value)}
                    placeholder="Ou digite o nome se respondeu outro..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-200 focus:border-amber-500 outline-none"
                  />
                </div>
              )}

              {onUpdateAncestralExu && (
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-red-400 uppercase block font-bold">
                    Exu Ancestral / Regente ({customAncestralExu?.trim() || step7ExuSuggestedName || exuRegente?.name || 'Exu'}):
                  </label>
                  <select
                    value={customAncestralExu || ''}
                    onChange={(e) => onUpdateAncestralExu(e.target.value)}
                    className="w-full bg-zinc-900 border border-red-900/60 rounded-xl px-2.5 py-1.5 text-xs text-red-200 focus:border-red-500 outline-none"
                  >
                    <option value="">
                      Automático ({step7ExuSuggestedName || entityResult.ancestralEntities.exuAncestral?.name || 'Exu'})
                    </option>
                    {allCatalogExus.map((e) => (
                      <option key={e.id} value={e.name}>
                        {e.name} ({e.primaryKingdom})
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={customAncestralExu ?? ''}
                    onChange={(e) => onUpdateAncestralExu(e.target.value)}
                    placeholder="Ou digite o Exu que respondeu..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-200 focus:border-red-500 outline-none"
                  />
                </div>
              )}

              {onUpdateAncestralPombagira && (
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-purple-300 uppercase block font-bold">
                    Pombagira Ancestral / Regente ({customAncestralPombagira?.trim() || step7PombagiraSuggestedName || pombagiraRegente?.name || 'Pombagira'}):
                  </label>
                  <select
                    value={customAncestralPombagira || ''}
                    onChange={(e) => onUpdateAncestralPombagira(e.target.value)}
                    className="w-full bg-zinc-900 border border-purple-900/60 rounded-xl px-2.5 py-1.5 text-xs text-purple-200 focus:border-purple-500 outline-none"
                  >
                    <option value="">
                      Automático ({step7PombagiraSuggestedName || entityResult.ancestralEntities.pombagiraAncestral?.name || 'Pombagira'})
                    </option>
                    {allCatalogPombagiras.map((e) => (
                      <option key={e.id} value={e.name}>
                        {e.name} ({e.primaryKingdom})
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={customAncestralPombagira ?? ''}
                    onChange={(e) => onUpdateAncestralPombagira(e.target.value)}
                    placeholder="Ou digite a Pombagira que respondeu..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-200 focus:border-purple-500 outline-none"
                  />
                </div>
              )}
            </div>
            {(customAncestralExu || customAncestralPombagira) && (
              <button
                type="button"
                onClick={() => {
                  if (onUpdateAncestralExu) onUpdateAncestralExu('');
                  if (onUpdateAncestralPombagira) onUpdateAncestralPombagira('');
                }}
                className="mt-2 text-[10px] font-mono text-stone-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
              >
                <RotateCw className="w-3 h-3" />
                Restaurar Ancestrais Automáticos do Tabuleiro
              </button>
            )}
          </details>
        )}

        {/* LISTA COMPACTA E ORGANIZADA: EXUS PRIMEIRO, DEPOIS POMBAGIRAS, NA ORDEM DO FUNDAMENTO */}
        {(() => {
          const exus = displayedEntities.filter((ent) => ent.type === 'exu');
          const pombagiras = displayedEntities.filter((ent) => ent.type === 'pombagira');
          const groups: Array<{ title: string; color: string; border: string; badge: string; items: typeof exus }> = [];
          if (entityFilter === 'all' || entityFilter === 'exu' || entityFilter === 'bridge') {
            groups.push({
              title: isStep7 ? 'EXUS DO CRUZAMENTO — 1º JOGO (EXU ANCESTRAL)' : 'EXUS DO CRUZAMENTO',
              color: 'text-red-300',
              border: 'border-red-900/60',
              badge: 'bg-red-950 text-red-300 border-red-800/60',
              items: exus,
            });
          }
          if (entityFilter === 'all' || entityFilter === 'pombagira' || entityFilter === 'bridge') {
            groups.push({
              title: isStep7 ? 'POMBAGIRAS DO CRUZAMENTO — 2º JOGO (POMBAGIRA ANCESTRAL)' : 'POMBAGIRAS DO CRUZAMENTO',
              color: 'text-purple-300',
              border: 'border-purple-900/60',
              badge: 'bg-purple-950 text-purple-200 border-purple-800/60',
              items: pombagiras,
            });
          }

          if (displayedEntities.length === 0) {
            return (
              <div className="text-center py-6 text-stone-500 text-xs font-mono">
                Nenhum guardião encontrado com o filtro "{entitySearch}".
              </div>
            );
          }

          return groups.map((group) => (
            <div key={group.title} className="space-y-2">
              <div className={'flex flex-wrap items-center justify-between gap-2 border-b pb-1.5 ' + group.border}>
                <h5 className={'text-[11px] font-mono uppercase tracking-wider font-bold ' + group.color}>
                  {group.title}
                </h5>
                <span className={'text-[10px] px-2 py-0.5 rounded border font-mono ' + group.badge}>
                  {group.items.length} possíveis
                </span>
              </div>
              {group.items.length === 0 ? (
                <p className="text-[11px] text-stone-500 italic">Nenhuma entidade neste filtro.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {group.items.map((ent) => {
                    const isExpanded = expandedEntityId === ent.id;
                    const isChosen = chosenEntityName === ent.name;
                    const isConfirmedAncestral = isStep7 && ent.type === 'exu'
                      ? (customAncestralExu?.trim() || step7ExuSuggestedName || exuRegente?.name) === ent.name
                      : isStep7 && ent.type === 'pombagira'
                      ? (customAncestralPombagira?.trim() || step7PombagiraSuggestedName || pombagiraRegente?.name) === ent.name
                      : false;
                    const isDirectBridge = isDirectBridgeEntity(ent);
                    const highlight = isChosen || isConfirmedAncestral;

                    return (
                      <div
                        key={ent.id}
                        className={'rounded-xl border transition-all ' + (
                          highlight
                            ? 'border-amber-500 bg-amber-950/20 ring-1 ring-amber-500/40'
                            : ent.type === 'exu'
                            ? 'border-red-950 bg-black/70 hover:border-red-700/60'
                            : 'border-purple-950 bg-black/70 hover:border-purple-700/60'
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setExpandedEntityId(isExpanded ? null : ent.id);
                            if (isStep7 && ent.type === 'exu' && onUpdateAncestralExu) {
                              onUpdateAncestralExu(ent.name);
                            } else if (isStep7 && ent.type === 'pombagira' && onUpdateAncestralPombagira) {
                              onUpdateAncestralPombagira(ent.name);
                            }
                          }}
                          className="w-full text-left p-2.5 space-y-1 cursor-pointer"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className={'w-2 h-2 rounded-full shrink-0 ' + (
                                ent.type === 'exu' ? 'bg-red-500' : 'bg-purple-500'
                              )} />
                              <span className="text-xs font-semibold text-stone-100 leading-tight">{ent.name}</span>
                            </div>
                            <span className={'text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded shrink-0 ' + group.badge}>
                              {ent.type === 'exu' ? 'Exu' : 'Pombagira'}
                            </span>
                          </div>
                          <p className="text-[10px] text-stone-400 italic line-clamp-1">{ent.meaning}</p>
                          <div className="flex flex-wrap items-center justify-between gap-1 pt-1 border-t border-zinc-900 text-[9px] font-mono">
                            <div className="flex items-center gap-1 flex-wrap">
                              {isDirectBridge && (
                                <span className="bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/30 font-bold">
                                  Ponte Direta
                                </span>
                              )}
                              <span className="text-stone-500">{ent.primaryKingdom.toUpperCase()}</span>
                            </div>
                            <span className="text-amber-400 flex items-center gap-0.5">
                              {highlight ? 'CONFIRMADO' : isExpanded ? 'Recolher' : 'Ver Fundamento'}
                              {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                            </span>
                          </div>
                        </button>

                        {isExpanded && (
                          <div className="px-3 pb-3 pt-2 border-t border-zinc-900 bg-zinc-950/80 space-y-2 text-[11px]">
                            <p className="text-stone-300 leading-relaxed">{ent.description}</p>
                            {(ent.personalityArchetype || ent.ancestralRootRole || ent.oracleVoice) && (
                              <div className="space-y-1.5 bg-zinc-900/70 p-2.5 rounded-lg border border-amber-900/30">
                                {ent.personalityArchetype && (
                                  <p><strong className="text-amber-300 font-mono uppercase block">Postura de cabeça:</strong> <span className="text-stone-200">{ent.personalityArchetype}</span></p>
                                )}
                                {ent.ancestralRootRole && (
                                  <p><strong className="text-purple-300 font-mono uppercase block">Atuação na Raiz:</strong> <span className="text-stone-200">{ent.ancestralRootRole}</span></p>
                                )}
                                {ent.oracleVoice && (
                                  <p><strong className="text-red-400 font-mono uppercase block">Voz Oracular:</strong> <span className="text-amber-200 font-serif italic">"{ent.oracleVoice}"</span></p>
                                )}
                              </div>
                            )}
                            <div className="space-y-1 bg-black p-2.5 rounded-lg border border-zinc-900">
                              <p><strong className="text-amber-400 font-mono uppercase block">Padê & Firmatura:</strong> <span className="text-stone-200">{ent.offerings}</span></p>
                              <p><strong className="text-amber-400 font-mono uppercase block">Bebida & Fumo:</strong> <span className="text-stone-200">{ent.beverage} • {ent.smoke}</span></p>
                              <p><strong className="text-amber-400 font-mono uppercase block">Ervas:</strong> <span className="text-stone-200">{ent.herbs.join(', ')}</span></p>
                            </div>
                            {onSelectGuardian && (
                              <div className="pt-1 flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => onSelectGuardian(ent.name, ent)}
                                  className={'px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ' + (
                                    isChosen
                                      ? 'bg-amber-500 text-slate-950'
                                      : 'bg-zinc-900 hover:bg-zinc-800 text-amber-300 border border-amber-500/40'
                                  )}
                                >
                                  <FlamingSevenStar size={14} showBorder={false} />
                                  {isChosen ? 'Guardião Fixado na Mesa do Tata' : 'Fixar como Guardião Desta Caída'}
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ));
        })()}
      </section>

      {/* REVELAÇÃO DA RAIZ ANCESTRAL DA COROA NA 7ª CAÍDA */}
      {isStep7 && (
        <div className="bg-gradient-to-r from-red-950/60 via-black to-amber-950/50 p-6 md:p-8 rounded-3xl border border-amber-500/60 space-y-5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-amber-900/50 pb-4">
            <div className="flex items-center gap-3">
              <FlamingSevenStar size={28} showBorder={false} className="animate-pulse shrink-0" />
              <div>
                <h4 className="text-xl md:text-2xl font-serif font-bold text-amber-300 tracking-wide">
                  Guardiões de Raiz Ancestral & Coroa do Consulente
                </h4>
                <p className="text-xs md:text-sm text-stone-300">
                  Revelação da 7ª Caída no Cruzamento {rulingKingdom.name} × {directionKingdom.name}{' '}
                  ({isPositive ? 'Maioral + Concordância' : 'Maioral − Cobrança de Raiz'})
                </p>
              </div>
            </div>
            <span className="text-xs uppercase font-mono px-3.5 py-1.5 rounded-lg bg-amber-950 text-amber-200 border border-amber-700 font-bold tracking-wider shrink-0">
              7ª CAÍDA • RAIZ
            </span>
          </div>

          {crossingTreaty?.ancestralImpact && (
            <div className="bg-black/80 p-4 rounded-2xl border border-amber-500/30 space-y-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Fundamento de Sangue Espiritual & Linhagem ({crossingTreaty.title}):
              </span>
              <p className="text-xs md:text-sm text-stone-200 leading-relaxed">
                {crossingTreaty.ancestralImpact}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {exuRegente && (
              <div className="bg-black/90 p-6 rounded-2xl border border-red-800/70 space-y-3.5 shadow-2xl hover:border-red-600/80 transition-all">
                <div className="flex items-center justify-between border-b border-red-900/40 pb-2.5">
                  <span className="text-xs uppercase font-mono text-red-400 font-bold tracking-wider">
                    Guardião Ancestral de Raiz
                  </span>
                  <span className="text-xs font-mono font-bold uppercase bg-red-950 text-red-200 px-2.5 py-0.5 rounded border border-red-700">
                    Linhagem Exu
                  </span>
                </div>
                <h5 className="text-2xl md:text-3xl font-serif text-amber-300 font-bold tracking-wide leading-tight drop-shadow-md">
                  {exuRegente.name}
                </h5>

                {onUpdateAncestralExu && (
                  <div className="bg-red-950/30 p-3 rounded-xl border border-red-700/50 space-y-2">
                    <label className="text-[10px] font-mono uppercase text-amber-300 font-bold flex items-center gap-1.5">
                      <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                      Editar Exu Ancestral de Raiz (Caso o Oráculo Responda Diferente):
                    </label>
                    <select
                      value={customAncestralExu || exuRegente.name}
                      onChange={(e) => onUpdateAncestralExu(e.target.value)}
                      className="w-full bg-black border border-red-800/70 rounded-lg px-2.5 py-1.5 text-xs text-amber-200 focus:border-amber-500 outline-none"
                    >
                      <option value="">
                        Automático do Tabuleiro ({entityResult.ancestralEntities.exuAncestral?.name || 'Exu'})
                      </option>
                      {allCatalogExus.map((e) => (
                        <option key={e.id} value={e.name}>
                          {e.name} ({e.primaryKingdom.toUpperCase()})
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={customAncestralExu ?? ''}
                      onChange={(e) => onUpdateAncestralExu(e.target.value)}
                      placeholder="Ou digite o nome exato do Exu Ancestral que respondeu..."
                      className="w-full bg-black/80 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-stone-100 focus:border-red-500 outline-none"
                    />
                  </div>
                )}
                <p className="text-sm text-amber-100/90 font-serif italic border-l-2 border-red-600/60 pl-3 my-1.5 font-medium">
                  {exuRegente.meaning}
                </p>
                <p className="text-sm text-stone-200 leading-relaxed font-sans">
                  {exuRegente.description}
                </p>

                {(exuRegente.personalityArchetype ||
                  exuRegente.ancestralRootRole ||
                  exuRegente.oracleVoice) && (
                  <div className="bg-red-950/20 p-3.5 rounded-xl border border-red-900/40 space-y-2 text-xs">
                    {exuRegente.personalityArchetype && (
                      <div>
                        <strong className="text-amber-300 font-mono uppercase text-[10px] block">
                          Traço de Personalidade na Coroa:
                        </strong>
                        <span className="text-stone-200">{exuRegente.personalityArchetype}</span>
                      </div>
                    )}
                    {exuRegente.ancestralRootRole && (
                      <div>
                        <strong className="text-red-300 font-mono uppercase text-[10px] block">
                          Missão na Raiz Ancestral:
                        </strong>
                        <span className="text-stone-200">{exuRegente.ancestralRootRole}</span>
                      </div>
                    )}
                    {exuRegente.oracleVoice && (
                      <div className="pt-1 border-t border-red-900/30">
                        <strong className="text-amber-400 font-mono uppercase text-[10px] block">
                          Sentença do Guardião:
                        </strong>
                        <span className="text-amber-200 font-serif italic">
                          "{exuRegente.oracleVoice}"
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 text-xs text-stone-300 space-y-2">
                  <div>
                    <strong className="text-amber-400 font-mono uppercase text-[11px] block">
                      Firmamento / Oferenda:
                    </strong>{' '}
                    <span className="text-stone-100 font-medium">{exuRegente.offerings}</span>
                  </div>
                  <div>
                    <strong className="text-amber-400 font-mono uppercase text-[11px] block">
                      Bebida & Fumo:
                    </strong>{' '}
                    <span className="text-stone-100 font-medium">
                      {exuRegente.beverage} • {exuRegente.smoke}
                    </span>
                  </div>
                  <div>
                    <strong className="text-amber-400 font-mono uppercase text-[11px] block">
                      Ervas de Raiz:
                    </strong>{' '}
                    <span className="text-stone-100 font-medium">
                      {exuRegente.herbs.join(', ')}
                    </span>
                  </div>
                </div>

                {onSelectGuardian && (
                  <button
                    type="button"
                    onClick={() => onSelectGuardian(exuRegente.name, exuRegente)}
                    className="w-full py-2.5 rounded-xl bg-red-950 hover:bg-red-900 border border-red-500/60 text-amber-200 text-xs font-bold cursor-pointer transition-all"
                  >
                    Fixar {exuRegente.name} como Guardião da 7ª Caída
                  </button>
                )}
              </div>
            )}

            {pombagiraRegente && (
              <div className="bg-black/90 p-6 rounded-2xl border border-purple-800/70 space-y-3.5 shadow-2xl hover:border-purple-600/80 transition-all">
                <div className="flex items-center justify-between border-b border-purple-900/40 pb-2.5">
                  <span className="text-xs uppercase font-mono text-purple-400 font-bold tracking-wider">
                    Guardiã Ancestral de Raiz
                  </span>
                  <span className="text-xs font-mono font-bold uppercase bg-purple-950 text-purple-200 px-2.5 py-0.5 rounded border border-purple-700">
                    Linhagem Pombagira
                  </span>
                </div>
                <h5 className="text-2xl md:text-3xl font-serif text-amber-300 font-bold tracking-wide leading-tight drop-shadow-md">
                  {pombagiraRegente.name}
                </h5>

                {onUpdateAncestralPombagira && (
                  <div className="bg-purple-950/30 p-3 rounded-xl border border-purple-700/50 space-y-2">
                    <label className="text-[10px] font-mono uppercase text-amber-300 font-bold flex items-center gap-1.5">
                      <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                      Editar Pombagira Ancestral de Raiz (Caso o Oráculo Responda Diferente):
                    </label>
                    <select
                      value={customAncestralPombagira || pombagiraRegente.name}
                      onChange={(e) => onUpdateAncestralPombagira(e.target.value)}
                      className="w-full bg-black border border-purple-800/70 rounded-lg px-2.5 py-1.5 text-xs text-amber-200 focus:border-amber-500 outline-none"
                    >
                      <option value="">
                        Automático do Tabuleiro ({entityResult.ancestralEntities.pombagiraAncestral?.name || 'Pombagira'})
                      </option>
                      {allCatalogPombagiras.map((e) => (
                        <option key={e.id} value={e.name}>
                          {e.name} ({e.primaryKingdom.toUpperCase()})
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={customAncestralPombagira ?? ''}
                      onChange={(e) => onUpdateAncestralPombagira(e.target.value)}
                      placeholder="Ou digite o nome exato da Pombagira Ancestral que respondeu..."
                      className="w-full bg-black/80 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-stone-100 focus:border-purple-500 outline-none"
                    />
                  </div>
                )}
                <p className="text-sm text-amber-100/90 font-serif italic border-l-2 border-purple-600/60 pl-3 my-1.5 font-medium">
                  {pombagiraRegente.meaning}
                </p>
                <p className="text-sm text-stone-200 leading-relaxed font-sans">
                  {pombagiraRegente.description}
                </p>

                {(pombagiraRegente.personalityArchetype ||
                  pombagiraRegente.ancestralRootRole ||
                  pombagiraRegente.oracleVoice) && (
                  <div className="bg-purple-950/20 p-3.5 rounded-xl border border-purple-900/40 space-y-2 text-xs">
                    {pombagiraRegente.personalityArchetype && (
                      <div>
                        <strong className="text-amber-300 font-mono uppercase text-[10px] block">
                          Traço de Personalidade na Coroa:
                        </strong>
                        <span className="text-stone-200">
                          {pombagiraRegente.personalityArchetype}
                        </span>
                      </div>
                    )}
                    {pombagiraRegente.ancestralRootRole && (
                      <div>
                        <strong className="text-purple-300 font-mono uppercase text-[10px] block">
                          Missão na Raiz Ancestral:
                        </strong>
                        <span className="text-stone-200">{pombagiraRegente.ancestralRootRole}</span>
                      </div>
                    )}
                    {pombagiraRegente.oracleVoice && (
                      <div className="pt-1 border-t border-purple-900/30">
                        <strong className="text-amber-400 font-mono uppercase text-[10px] block">
                          Sentença da Guardiã:
                        </strong>
                        <span className="text-amber-200 font-serif italic">
                          "{pombagiraRegente.oracleVoice}"
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 text-xs text-stone-300 space-y-2">
                  <div>
                    <strong className="text-amber-400 font-mono uppercase text-[11px] block">
                      Firmamento / Oferenda:
                    </strong>{' '}
                    <span className="text-stone-100 font-medium">{pombagiraRegente.offerings}</span>
                  </div>
                  <div>
                    <strong className="text-amber-400 font-mono uppercase text-[11px] block">
                      Bebida & Fumo:
                    </strong>{' '}
                    <span className="text-stone-100 font-medium">
                      {pombagiraRegente.beverage} • {pombagiraRegente.smoke}
                    </span>
                  </div>
                  <div>
                    <strong className="text-amber-400 font-mono uppercase text-[11px] block">
                      Ervas de Raiz:
                    </strong>{' '}
                    <span className="text-stone-100 font-medium">
                      {pombagiraRegente.herbs.join(', ')}
                    </span>
                  </div>
                </div>

                {onSelectGuardian && (
                  <button
                    type="button"
                    onClick={() => onSelectGuardian(pombagiraRegente.name, pombagiraRegente)}
                    className="w-full py-2.5 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-500/60 text-amber-200 text-xs font-bold cursor-pointer transition-all"
                  >
                    Fixar {pombagiraRegente.name} como Guardiã da 7ª Caída
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
