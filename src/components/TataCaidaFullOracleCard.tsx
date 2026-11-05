import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  Dices,
  Flame,
  CheckCircle2,
  Compass,
  BookOpen,
  Search,
  ChevronDown,
  ChevronUp,
  Star,
  Edit3,
  RotateCw,
} from 'lucide-react';
import {
  oracleKingdoms,
  caidasDefinitions,
  CastResult,
  getEntitiesForCast,
  isCoinSpiritual,
  getKingdomCombinationByKeys,
  getMacumbaFundamentoForCast,
  getKingdomShortName,
} from '../data/oracle';
import { kingdoms } from '../data/kingdoms';
import { entities as allCatalogEntities } from '../data/entities';
import { AncestralEntity } from '../types';
import {
  generateCompleteCaidaExamination,
  CAIDA_FOUR_STATE_MATRIX,
} from '../data/tataMasterCodex';

export interface TataCaidaFullOracleCardProps {
  cast: CastResult;
  stepNumber: number;
  chosenEntityName?: string;
  customAncestralExu?: string;
  customAncestralPombagira?: string;
  customQuestion?: string;
  onCustomQuestionChange?: (question: string) => void;
  onSelectGuardian?: (entityName: string, entity?: AncestralEntity) => void;
  onUpdateAncestralExu?: (name: string) => void;
  onUpdateAncestralPombagira?: (name: string) => void;
  onOpenStudyGuideForCaida?: (caidaId: number) => void;
}

export const TataCaidaFullOracleCard: React.FC<TataCaidaFullOracleCardProps> = ({
  cast,
  stepNumber,
  chosenEntityName,
  customAncestralExu,
  customAncestralPombagira,
  customQuestion,
  onCustomQuestionChange,
  onSelectGuardian,
  onUpdateAncestralExu,
  onUpdateAncestralPombagira,
  onOpenStudyGuideForCaida,
}) => {
  const [entityFilter, setEntityFilter] = useState<'all' | 'exu' | 'pombagira'>('all');
  const [showFullCatalog, setShowFullCatalog] = useState<boolean>(false);
  const [expandedEntityId, setExpandedEntityId] = useState<string | null>(null);
  const [entitySearch, setEntitySearch] = useState<string>('');

  const idx = Math.max(0, Math.min(6, stepNumber - 1));
  const definition = caidasDefinitions[idx] || caidasDefinitions[0];
  const rulingKingdom = oracleKingdoms[cast.openCowries] || oracleKingdoms[1];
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
      beverage: fallback?.beverage || 'Marafo de alambique consagrado',
      smoke: fallback?.smoke || (defaultType === 'exu' ? 'Charuto de folha escura' : 'Cigarrilha de palha'),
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
      spiritualCounsel = `Limpeza afetiva, corte de miasmas passionais e fortalecimento do amor-próprio com ${pombagiraRegente?.name || 'a Guardiã do Cruzamento'}.`;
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
      thematicGuidance = `Alerta para drenagem bioenergética, somatização no ponto de tensão do ${rulingKingdom.name} ou infiltração de miasmas no campo áurico (${isSpiritual ? 'origem espiritual/obsessiva' : 'origem física/estresse material'}).`;
      actionRecommendation = `Priorize o cuidado médico e físico imediato aliado ao recolhimento estratégico. Corte o contato com focos de exaustão e conflito.`;
      spiritualCounsel = `Sacudimento e banho de descarrego profundo com ${exuRegente?.herbs?.join(', ') || 'Guiné, Arruda e Aroeira'}, firmando ponto de guarda na Kalunga/Matas.`;
    }
  } else if (definition.id === 5) {
    if (isPositive) {
      thematicGuidance = `Soberania de guarda: os sentinelas do ${rulingKingdom.name} cruzados com o ${directionKingdom.name} neutralizam emboscadas e garantem superioridade estratégica sobre adversários.`;
      actionRecommendation = `Mantenha o silêncio de guerra: quem mostra o jogo antes da hora entrega a vitória. Avance com frieza e precisão.`;
      spiritualCounsel = `Reforço de ponto firmado a ${exuRegente?.name || 'Exu'} e ${pombagiraRegente?.name || 'Pombagira'} em agradecimento pela blindagem ativa.`;
    } else {
      thematicGuidance = `Demanda ativa, olho-gordo focado ou quizila espiritual detectada no eixo ${rulingKingdom.name} × ${directionKingdom.name} (${isSpiritual ? 'feitiço, projeção astral ou cobrança espiritual' : 'traição, boicote humano ou intriga material'}).`;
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
      spiritualCounsel = `Firmeza de honra à Raiz Ancestral no ${rulingKingdom.name} (${exuRegente?.offerings || 'Vela, padê, bebida e fumo ritual'}). ${pombagiraRegente?.oracleVoice ? `Sentença de ${pombagiraRegente.name}: "${pombagiraRegente.oracleVoice}"` : ''}`;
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
    chosenEntityName,
    customQuestion
  );
  const fourStates = CAIDA_FOUR_STATE_MATRIX[definition.id] || CAIDA_FOUR_STATE_MATRIX[1];
  const allEntities = showFullCatalog
    ? allCatalogEntities
    : entityResult.allCrossingEntities || [];
  const crossingExus = showFullCatalog
    ? allCatalogExus
    : entityResult.crossingExus || [];
  const crossingPombagiras = showFullCatalog
    ? allCatalogPombagiras
    : entityResult.crossingPombagiras || [];

  const displayedEntities = allEntities.filter((ent) => {
    if (entityFilter === 'exu' && ent.type !== 'exu') return false;
    if (entityFilter === 'pombagira' && ent.type !== 'pombagira') return false;
    if (!entitySearch) return true;
    const q = entitySearch.toLowerCase();
    return (
      ent.name.toLowerCase().includes(q) ||
      ent.meaning.toLowerCase().includes(q) ||
      ent.description.toLowerCase().includes(q) ||
      ent.beverage.toLowerCase().includes(q) ||
      ent.smoke.toLowerCase().includes(q) ||
      ent.offerings.toLowerCase().includes(q) ||
      ent.herbs.some((h) => h.toLowerCase().includes(q))
    );
  });

  return (
    <div className="bg-zinc-950/90 border border-amber-500/30 rounded-2xl p-4 md:p-6 shadow-[0_0_25px_rgba(0,0,0,0.5)] space-y-5">
      {/* Header - Caída Num & Title */}
      <div className="flex flex-wrap md:flex-nowrap items-start md:items-center justify-between border-b border-zinc-800/60 pb-4 gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase bg-amber-950 text-amber-300 px-2.5 py-0.5 rounded border border-amber-800/60 font-bold">
              Tratado Oracular Completo • Etapa {definition.id} de 7
            </span>
            <h3 className="text-xl md:text-2xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
              {definition.title}
            </h3>
          </div>
          <p className="text-stone-400 text-xs md:text-sm">{definition.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 flex items-center gap-2">
            <Dices className="w-4 h-4 text-amber-500" />
            <span className="text-amber-500 font-bold font-mono text-xs">
              {cast.openCowries} Abertos ({getKingdomShortName(rulingKingdom.name)})
            </span>
          </div>
          <div
            className={`px-3 py-1 rounded-full border flex items-center gap-2 ${
              isPositive
                ? 'bg-emerald-950/30 border-emerald-900/50'
                : 'bg-red-950/30 border-red-900/50'
            }`}
          >
            {isPositive ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            ) : (
              <Flame className="w-4 h-4 text-red-500" />
            )}
            <span
              className={`font-bold font-mono text-xs ${
                isPositive ? 'text-emerald-500' : 'text-red-500'
              }`}
            >
              Búzio Negro: {isPositive ? 'Maioral (+) Aberto' : 'Maioral (−) Fechado'}
            </span>
          </div>
          <div className="px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/50 flex items-center gap-1.5 text-purple-300 font-mono text-xs">
            <span>{isSpiritual ? 'Moeda: Cara (Espiritual)' : 'Moeda: Coroa (Material)'}</span>
          </div>
        </div>
      </div>

      {/* Dynamic Interpretation Blocks */}
      <div className="space-y-4">
        {/* EXAME TOTAL CIRÚRGICO DA CAÍDA OU PERGUNTA FEITA AO JOGO */}
        <div
          className={`p-4 md:p-5 rounded-2xl border space-y-4 shadow-xl ${
            isPositive
              ? 'bg-gradient-to-br from-emerald-950/30 via-black to-zinc-950 border-emerald-700/50'
              : 'bg-gradient-to-br from-red-950/35 via-black to-zinc-950 border-red-700/50'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-800/80 pb-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                Exame Total de Jogo • Anatomia Cirúrgica da {definition.title}
              </span>
              <h4 className="text-base md:text-lg font-serif font-bold text-stone-100 mt-0.5">
                {totalExam.stateLabel}
              </h4>
            </div>
            <span
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase border shrink-0 ${
                isPositive
                  ? 'bg-emerald-950/90 text-emerald-200 border-emerald-600/60'
                  : 'bg-red-950/90 text-red-200 border-red-600/60'
              }`}
            >
              Estado Ativo: {totalExam.stateCode} ({isPositive ? 'Caminho Aberto' : 'Corte Exigido'})
            </span>
          </div>

          {/* Campo de Pergunta Específica feita a esta Caída */}
          {onCustomQuestionChange && (
            <div className="bg-black/80 p-3 rounded-xl border border-zinc-800/80 space-y-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Pergunta Específica Feita a Esta Caída (Opcional — deixe em branco para leitura do setor padrão):
              </label>
              <input
                type="text"
                value={customQuestion || ''}
                onChange={(e) => onCustomQuestionChange(e.target.value)}
                placeholder={`Ex.: Pergunta direta cravada na ${definition.title}...`}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/60"
              />
            </div>
          )}

          {/* Veredito Direto na Lata */}
          <div className="bg-black/90 p-4 rounded-xl border border-amber-500/30 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              1. Sentença Direta da Mesa ({totalExam.stateCode}):
            </span>
            <p className="text-xs md:text-sm text-stone-100 font-serif leading-relaxed font-medium">
              {totalExam.vereditoDireto}
            </p>
          </div>

          {/* Matriz dos 4 Estados Cirúrgicos da Caída (Maioral × Moeda) */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold block">
              2. Os 4 Estados Cirúrgicos Desta Caída (Comparativo Maioral × Moeda):
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              <div
                className={`p-3 rounded-xl border transition-all ${
                  isPositive && isSpiritual
                    ? 'bg-emerald-950/60 border-emerald-400 text-emerald-100 ring-1 ring-emerald-400/50 shadow-md'
                    : 'bg-zinc-950/60 border-zinc-800/80 text-stone-400 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <strong className="font-mono uppercase text-[10px] text-emerald-300">
                    + CARA (Maioral + • Espiritual / Ku-Mpemba)
                  </strong>
                  {isPositive && isSpiritual && (
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-400 text-slate-950 font-bold uppercase">
                      Cravado na Mesa
                    </span>
                  )}
                </div>
                <p className="leading-relaxed">{fourStates.plusCara}</p>
              </div>

              <div
                className={`p-3 rounded-xl border transition-all ${
                  isPositive && !isSpiritual
                    ? 'bg-emerald-950/60 border-amber-400 text-amber-100 ring-1 ring-amber-400/50 shadow-md'
                    : 'bg-zinc-950/60 border-zinc-800/80 text-stone-400 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <strong className="font-mono uppercase text-[10px] text-amber-300">
                    + COROA (Maioral + • Material / Ku-Nseke)
                  </strong>
                  {isPositive && !isSpiritual && (
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-bold uppercase">
                      Cravado na Mesa
                    </span>
                  )}
                </div>
                <p className="leading-relaxed">{fourStates.plusCoroa}</p>
              </div>

              <div
                className={`p-3 rounded-xl border transition-all ${
                  !isPositive && isSpiritual
                    ? 'bg-red-950/60 border-purple-400 text-purple-100 ring-1 ring-purple-400/50 shadow-md'
                    : 'bg-zinc-950/60 border-zinc-800/80 text-stone-400 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <strong className="font-mono uppercase text-[10px] text-purple-300">
                    − CARA (Maioral − • Demanda Espiritual / Ku-Mpemba)
                  </strong>
                  {!isPositive && isSpiritual && (
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-400 text-slate-950 font-bold uppercase">
                      Cravado na Mesa
                    </span>
                  )}
                </div>
                <p className="leading-relaxed">{fourStates.minusCara}</p>
              </div>

              <div
                className={`p-3 rounded-xl border transition-all ${
                  !isPositive && !isSpiritual
                    ? 'bg-red-950/60 border-red-400 text-red-100 ring-1 ring-red-400/50 shadow-md'
                    : 'bg-zinc-950/60 border-zinc-800/80 text-stone-400 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <strong className="font-mono uppercase text-[10px] text-red-300">
                    − COROA (Maioral − • Conduta / Material / Ku-Nseke)
                  </strong>
                  {!isPositive && !isSpiritual && (
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-red-400 text-slate-950 font-bold uppercase">
                      Cravado na Mesa
                    </span>
                  )}
                </div>
                <p className="leading-relaxed">{fourStates.minusCoroa}</p>
              </div>
            </div>
          </div>

          {/* Anatomia da Causa & Selos Gráficos Ypykuéra + Tempo Astromágico */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-800 space-y-1.5">
              <strong className="text-[10px] font-mono uppercase text-amber-400 block">
                3. Anatomia da Raiz & Movimento no Tabuleiro:
              </strong>
              <p className="text-stone-200 leading-relaxed">{totalExam.anatomiaDaCausa}</p>
              <p className="text-stone-300 leading-relaxed pt-1 border-t border-zinc-900">
                {totalExam.movimentoDoTabuleiro}
              </p>
            </div>

            <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-800 space-y-1.5">
              <strong className="text-[10px] font-mono uppercase text-amber-400 block">
                4. Guardião Ativo & Geometria do Tridente ({totalExam.tridentGeometry.name}):
              </strong>
              <p className="text-stone-200 leading-relaxed">
                <strong className="text-amber-300">{totalExam.activeGuardian.name}:</strong>{' '}
                {totalExam.activeGuardian.archetypeOrRoot}
              </p>
              <p className="text-amber-200/90 font-serif italic pt-1 border-t border-zinc-900">
                Sentença: "{totalExam.activeGuardian.oracleVoice}"
              </p>
            </div>

            <div className="bg-zinc-950/90 p-3.5 rounded-xl border border-amber-800/40 space-y-1.5">
              <strong className="text-[10px] font-mono uppercase text-amber-400 block">
                5. Selos Gráficos Ypykuéra Desta Operação (Para Riscar / Firmar):
              </strong>
              <p className="text-stone-200 leading-relaxed">
                <strong className="text-amber-300">
                  Selo Principal — {totalExam.ypykueraSeal.name} (Nº {totalExam.ypykueraSeal.number}):
                </strong>{' '}
                {totalExam.ypykueraSeal.tupiEtymology} • {totalExam.ypykueraSeal.ritualApplication}
              </p>
              <p className="text-stone-300 leading-relaxed">
                <strong className="text-amber-300">
                  Selo Temático da Caída — {totalExam.secondarySeal.name}:
                </strong>{' '}
                {totalExam.secondarySeal.subtitle}
              </p>
              <p className="text-[11px] font-serif italic text-amber-200 pt-1 border-t border-zinc-900">
                Reza de Ignição do Selo: "{totalExam.ypykueraSeal.invocationMantra}"
              </p>
            </div>

            <div className="bg-zinc-950/90 p-3.5 rounded-xl border border-purple-800/40 space-y-1.5">
              <strong className="text-[10px] font-mono uppercase text-purple-300 block">
                6. Tempo Astromágico Exato (Astro, Dia, Lua, Velas & Resinas):
              </strong>
              <p className="text-stone-200 leading-relaxed">
                <strong className="text-purple-200">Dia & Astro:</strong>{' '}
                {totalExam.astroLunarTiming.planetaryDay} ({totalExam.astroLunarTiming.planetName} —{' '}
                {totalExam.astroLunarTiming.tupiStarName})
              </p>
              <p className="text-stone-200 leading-relaxed">
                <strong className="text-purple-200">Velas & Defumação do Astro:</strong> Velas:{' '}
                {totalExam.astroLunarTiming.candleColors} • Incensos/Resinas:{' '}
                {totalExam.astroLunarTiming.incenseAndResins}
              </p>
              <p className="text-stone-300 leading-relaxed pt-1 border-t border-zinc-900">
                <strong className="text-amber-300">Fase Lunar Ideal:</strong>{' '}
                {totalExam.astroLunarTiming.lunarPhaseName} ({totalExam.astroLunarTiming.bantuConcept}
                ) — {totalExam.astroLunarTiming.lunarSecret}
              </p>
            </div>
          </div>
        </div>

        {/* Tratado da Caída no Reino */}
        <div className="bg-zinc-900/40 p-4 rounded-xl border border-zinc-800/50 space-y-3">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
              {primaryInsightTitle}
            </h4>
            {onOpenStudyGuideForCaida && (
              <button
                type="button"
                onClick={() => onOpenStudyGuideForCaida(definition.id)}
                className="text-[11px] text-amber-400 hover:text-amber-300 font-serif flex items-center gap-1 transition-colors cursor-pointer"
                title="Abrir compêndio didático desta caída"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Abrir no Estudo das 7 Caídas</span>
              </button>
            )}
          </div>

          {kingdomCaida && kingdomCaida.items ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
              {kingdomCaida.items.map((item, i) => {
                let colorClass = 'text-stone-300 border-zinc-800';
                let isCurrentActive = false;

                if (
                  item.key.includes('Positivo') ||
                  item.key.includes('Maioral +') ||
                  item.key.includes('Vitória')
                ) {
                  colorClass = isPositive
                    ? 'text-emerald-300 border-emerald-500/60 bg-emerald-950/40'
                    : 'text-stone-400 border-zinc-800 opacity-60';
                  if (isPositive) isCurrentActive = true;
                } else if (
                  item.key.includes('Negativo') ||
                  item.key.includes('Maioral −') ||
                  item.key.includes('Maioral -') ||
                  item.key.includes('Derrota')
                ) {
                  colorClass = !isPositive
                    ? 'text-red-300 border-red-500/60 bg-red-950/40'
                    : 'text-stone-400 border-zinc-800 opacity-60';
                  if (!isPositive) isCurrentActive = true;
                } else if (item.key.includes('Cara')) {
                  colorClass = isSpiritual
                    ? 'text-purple-300 border-purple-500/60 bg-purple-950/40'
                    : 'text-stone-400 border-zinc-800 opacity-60';
                  if (isSpiritual) isCurrentActive = true;
                } else if (item.key.includes('Coroa')) {
                  colorClass = !isSpiritual
                    ? 'text-amber-300 border-amber-500/60 bg-amber-950/40'
                    : 'text-stone-400 border-zinc-800 opacity-60';
                  if (!isSpiritual) isCurrentActive = true;
                } else if (item.key.includes('Conselho') || item.key.includes('Como vencer')) {
                  colorClass = 'text-sky-300 border-sky-800/60 bg-sky-950/30';
                } else if (item.key.includes('Núcleo')) {
                  colorClass = 'text-stone-100 border-zinc-700 bg-zinc-900/60 md:col-span-2';
                }

                return (
                  <div
                    key={i}
                    className={`text-xs md:text-sm font-sans p-2.5 rounded-xl border flex flex-col justify-between gap-1 transition-all ${colorClass} ${
                      isCurrentActive ? 'ring-1 ring-amber-500/50 shadow-sm' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="uppercase text-[10px] md:text-[11px] tracking-wider font-bold">
                        {item.key}
                      </span>
                      {isCurrentActive && (
                        <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-500 text-slate-950 font-bold uppercase">
                          Ativo na Mesa
                        </span>
                      )}
                    </div>
                    <span className="leading-relaxed">{item.value}</span>
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* TRATADO DO CRUZAMENTO DE REINOS (ORIGEM × TRIDENTE) */}
        {crossingTreaty && (
          <div className="bg-gradient-to-r from-zinc-950 via-black to-zinc-950 p-4 rounded-xl border border-amber-900/40 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-900 pb-2">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                  Alquimia do Cruzamento: {crossingTreaty.title}
                </span>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-amber-950/80 text-amber-200 border border-amber-700/50 font-semibold">
                {crossingTreaty.formula}
              </span>
            </div>

            <p className="text-xs md:text-sm text-stone-300 leading-relaxed">
              {crossingTreaty.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              <div
                className={`p-3 rounded-xl border ${
                  isPositive
                    ? 'bg-emerald-950/30 border-emerald-700/50 text-emerald-200'
                    : 'bg-red-950/30 border-red-800/50 text-red-200'
                }`}
              >
                <strong className="font-mono uppercase text-[10px] block mb-1 tracking-wider">
                  {isPositive
                    ? '✦ Polo Luminoso Ativo no Cruzamento:'
                    : '⚠ Tensão & Sombra Ativa no Cruzamento:'}
                </strong>
                <span className="leading-relaxed">
                  {isPositive ? crossingTreaty.positive : crossingTreaty.tension}
                </span>
              </div>

              {definition.id === 1 && crossingTreaty.personalityImpact ? (
                <div className="p-3 rounded-xl border bg-amber-950/20 border-amber-800/40 text-amber-100">
                  <strong className="font-mono uppercase text-[10px] text-amber-400 block mb-1 tracking-wider">
                    ✦ Impacto na Personalidade & Psique:
                  </strong>
                  <span className="leading-relaxed">{crossingTreaty.personalityImpact}</span>
                </div>
              ) : definition.id === 7 && crossingTreaty.ancestralImpact ? (
                <div className="p-3 rounded-xl border bg-purple-950/25 border-purple-800/50 text-purple-100">
                  <strong className="font-mono uppercase text-[10px] text-purple-300 block mb-1 tracking-wider">
                    👑 Herança Ancestral & Raiz de Coroa no Cruzamento:
                  </strong>
                  <span className="leading-relaxed">{crossingTreaty.ancestralImpact}</span>
                </div>
              ) : (
                <div className="p-3 rounded-xl border bg-zinc-900/60 border-zinc-800 text-stone-300">
                  <strong className="font-mono uppercase text-[10px] text-amber-400 block mb-1 tracking-wider">
                    ✦ Reflexo Específico ({definition.theme}):
                  </strong>
                  <span className="leading-relaxed">
                    {definition.id === 2
                      ? crossingTreaty.love
                      : definition.id === 3
                      ? crossingTreaty.financial
                      : crossingTreaty.spiritual}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* SÍNTESE DO TEMA DA CAÍDA E ORIENTAÇÕES PRÁTICAS */}
        <div className="bg-black/90 p-4 rounded-xl border border-zinc-800/90 space-y-2">
          <span className="text-xs uppercase font-mono text-amber-400 font-bold block">
            Diagnóstico Oracular do Tema ({definition.theme}):
          </span>
          <p className="text-xs md:text-sm text-stone-200 font-serif leading-relaxed italic border-l-2 border-amber-500/60 pl-3">
            "{thematicGuidance}"
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-900 space-y-1">
            <strong className="text-xs uppercase font-mono text-emerald-400 block font-bold">
              Ação Prática no Material:
            </strong>
            <p className="text-xs md:text-sm text-stone-300 leading-relaxed">
              {actionRecommendation}
            </p>
          </div>

          <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-900 space-y-1">
            <strong className="text-xs uppercase font-mono text-red-400 block font-bold">
              Prescrição Espiritual & Firmatura:
            </strong>
            <p className="text-xs md:text-sm text-stone-300 leading-relaxed">{spiritualCounsel}</p>
          </div>
        </div>

        {/* CHAVE TÉCNICA E REINOS DO TABULEIRO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-black rounded-2xl p-4 border border-zinc-900 space-y-2">
            <h4 className="text-[11px] uppercase tracking-wider text-amber-500 font-mono font-bold">
              Cruzamento no Tabuleiro
            </h4>
            <ul className="space-y-1.5 text-xs text-stone-300">
              <li className="flex justify-between items-center border-b border-zinc-900/60 pb-1">
                <span className="text-stone-400">Reino dos Búzios (Origem):</span>
                <span className="text-red-400 font-bold">
                  {rulingKingdom.name} ({cast.openCowries})
                </span>
              </li>
              <li className="flex justify-between items-center border-b border-zinc-900/60 pb-1">
                <span className="text-stone-400">Tridente Aponta (Alvo):</span>
                <span className="text-blue-400 font-bold">
                  {directionKingdom.name} (Reino {cast.tridentDirection})
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-black rounded-2xl p-4 border border-zinc-900 space-y-1 flex flex-col justify-between">
            <h4 className="text-[11px] uppercase tracking-wider text-amber-500 font-mono font-bold">
              Chave de Fundamento
            </h4>
            <div className="my-auto">
              <p className="text-base font-serif text-amber-300 font-bold">
                {rulingKingdom.name} <ArrowRight className="inline w-3.5 h-3.5 text-stone-500" />{' '}
                {directionKingdom.name}
              </p>
              <p className="text-xs italic text-stone-400 font-serif">
                "{rulingKingdom.keyPhrase}"
              </p>
            </div>
          </div>
        </div>

        {/* FUNDAMENTO PRÁTICO DE FEITIÇARIA, FIRMEZA & MACUMBA DESTA CAÍDA */}
        <div
          className={`rounded-2xl p-5 border space-y-4 shadow-xl ${
            isPositive
              ? 'bg-gradient-to-br from-emerald-950/30 via-black to-zinc-950 border-emerald-800/50'
              : 'bg-gradient-to-br from-rose-950/40 via-black to-zinc-950 border-rose-800/60'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
            <div>
              <span
                className={`text-[10px] font-mono uppercase tracking-widest font-bold block ${
                  isPositive ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {macumba.tipoOperacao}
              </span>
              <h4 className="text-sm md:text-base font-serif font-bold text-amber-300 mt-0.5">
                {macumba.subtituloOperacao}
              </h4>
            </div>
            <span
              className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded-lg border font-bold shrink-0 ${
                isPositive
                  ? 'bg-emerald-950/80 text-emerald-200 border-emerald-700/60'
                  : 'bg-rose-950/80 text-rose-200 border-rose-700/60'
              }`}
            >
              {isPositive ? 'Firmeza / Sustentação (+)' : 'Macumba de Corte / Descarrego (−)'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="bg-black/90 p-3.5 rounded-xl border border-zinc-900 space-y-1">
              <strong className="text-[10px] font-mono uppercase text-amber-400 block">
                1. Ponto de Força & Local de Entrega:
              </strong>
              <p className="text-stone-200 leading-relaxed">{macumba.localDeEntrega}</p>
            </div>

            <div className="bg-black/90 p-3.5 rounded-xl border border-zinc-900 space-y-1">
              <strong className="text-[10px] font-mono uppercase text-amber-400 block">
                2. Toque do Cruzamento ({rulingKingdom.name} × {directionKingdom.name}):
              </strong>
              <p className="text-stone-200 leading-relaxed">{macumba.complementoDoCruzamento}</p>
            </div>

            <div className="bg-black/90 p-3.5 rounded-xl border border-zinc-900 space-y-1 md:col-span-2">
              <strong className="text-[10px] font-mono uppercase text-amber-400 block">
                3. Padê, Alquimia Material & Elementos no Alguidar ({rulingKingdom.name}):
              </strong>
              <p className="text-stone-200 leading-relaxed">{macumba.padeEAlquimiaMaterial}</p>
            </div>

            <div className="bg-black/90 p-3.5 rounded-xl border border-zinc-900 space-y-1 md:col-span-2">
              <strong className="text-[10px] font-mono uppercase text-red-400 block">
                4. Ato Litúrgico Específico da {definition.title}:
              </strong>
              <p className="text-stone-200 leading-relaxed">{macumba.atoLiturgicoDaCaida}</p>
            </div>

            <div className="bg-zinc-950/90 p-3.5 rounded-xl border border-emerald-900/40 space-y-1.5 md:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="text-[10px] font-mono uppercase text-emerald-400 block">
                  5. Ervas de Fundamento, Banho & Defumação de Petum:
                </strong>
                <div className="flex flex-wrap gap-1">
                  {macumba.ervasRecommendadas.map((herb, hIdx) => (
                    <span
                      key={hIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-200 border border-emerald-800/50"
                    >
                      {herb}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-stone-300 leading-relaxed">{macumba.banhoEDefumacao}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ENTIDADES QUE FALAM NO CRUZAMENTO */}
      <div className="bg-zinc-950/80 p-5 rounded-3xl border border-zinc-900 shadow-2xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-900 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500 animate-pulse" />
              <h4 className="text-base md:text-lg font-serif font-bold text-amber-300">
                Entidades Que Falam no Cruzamento: {rulingKingdom.name} × {directionKingdom.name}
              </h4>
            </div>
            <p className="text-xs text-stone-400 mt-0.5 font-serif">
              Seletor de Exus e Pombagiras que respondem pela {definition.title}. Clique em
              qualquer Guardião para inspecionar e fixá-lo na ficha desta Caída.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowFullCatalog(!showFullCatalog)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap ${
                showFullCatalog
                  ? 'bg-amber-600 text-black border-amber-300 shadow-md whitespace-nowrap'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-amber-300 border-amber-500/40 whitespace-nowrap'
              }`}
              title={`Alternar entre os guardiões deste cruzamento ou todos os ${allCatalogEntities.length} ancestrais do acervo caso o oráculo responda diferente`}
            >
              {showFullCatalog ? `✦ Exibindo Todo o Acervo (${allCatalogEntities.length})` : `Ver Todos os ${allCatalogEntities.length} Ancestrais`}
            </button>

            <div className="flex flex-wrap items-center bg-black p-1 rounded-xl border border-zinc-800">
              <button
                type="button"
                onClick={() => setEntityFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  entityFilter === 'all'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                Todos ({allEntities.length})
              </button>
              <button
                type="button"
                onClick={() => setEntityFilter('exu')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  entityFilter === 'exu'
                    ? 'bg-red-950 text-red-200 border border-red-500/60 shadow-sm'
                    : 'text-stone-400 hover:text-red-300'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                Exus ({crossingExus.length})
              </button>
              <button
                type="button"
                onClick={() => setEntityFilter('pombagira')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  entityFilter === 'pombagira'
                    ? 'bg-purple-950 text-purple-200 border border-purple-500/60 shadow-sm'
                    : 'text-stone-400 hover:text-purple-300'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-purple-500 inline-block" />
                Pombagiras ({crossingPombagiras.length})
              </button>
            </div>
          </div>
        </div>

        {/* EDIÇÃO DIRETA DOS ANCESTRAIS DA CAÍDA (CASO O ORÁCULO RESPONDA DIFERENTE) */}
        {(onSelectGuardian || onUpdateAncestralExu || onUpdateAncestralPombagira) && (
          <div className="bg-black/90 p-3.5 rounded-2xl border border-amber-500/40 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                Edição Sacerdotal dos Ancestrais Desta Caída (Caso o Oráculo Responda Diferente):
              </span>
              {(customAncestralExu || customAncestralPombagira) && (
                <button
                  type="button"
                  onClick={() => {
                    if (onUpdateAncestralExu) onUpdateAncestralExu('');
                    if (onUpdateAncestralPombagira) onUpdateAncestralPombagira('');
                  }}
                  className="text-[10px] font-mono text-stone-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>Restaurar Ancestrais Automáticos do Tabuleiro</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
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
                    <optgroup label="🎩 Exus (Todo o Acervo)">
                      {allCatalogExus.map((e) => (
                        <option key={e.id} value={e.name}>
                          {e.name} ({e.primaryKingdom})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="🌹 Pombagiras (Todo o Acervo)">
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
                    🎩 Exu Ancestral / Regente ({exuRegente?.name || 'Exu'}):
                  </label>
                  <select
                    value={customAncestralExu || exuRegente?.name || ''}
                    onChange={(e) => onUpdateAncestralExu(e.target.value)}
                    className="w-full bg-zinc-900 border border-red-900/60 rounded-xl px-2.5 py-1.5 text-xs text-red-200 focus:border-red-500 outline-none"
                  >
                    <option value="">
                      Automático ({entityResult.ancestralEntities.exuAncestral?.name || 'Exu'})
                    </option>
                    {allCatalogExus.map((e) => (
                      <option key={e.id} value={e.name}>
                        🎩 {e.name} ({e.primaryKingdom})
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={customAncestralExu ?? ''}
                    onChange={(e) => onUpdateAncestralExu(e.target.value)}
                    placeholder={`Editar Exu (Padrão: ${entityResult.ancestralEntities.exuAncestral?.name || 'Exu'})`}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-200 focus:border-red-500 outline-none"
                  />
                </div>
              )}

              {onUpdateAncestralPombagira && (
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-purple-300 uppercase block font-bold">
                    🌹 Pombagira Ancestral / Regente ({pombagiraRegente?.name || 'Pombagira'}):
                  </label>
                  <select
                    value={customAncestralPombagira || pombagiraRegente?.name || ''}
                    onChange={(e) => onUpdateAncestralPombagira(e.target.value)}
                    className="w-full bg-zinc-900 border border-purple-900/60 rounded-xl px-2.5 py-1.5 text-xs text-purple-200 focus:border-purple-500 outline-none"
                  >
                    <option value="">
                      Automático ({entityResult.ancestralEntities.pombagiraAncestral?.name || 'Pombagira'})
                    </option>
                    {allCatalogPombagiras.map((e) => (
                      <option key={e.id} value={e.name}>
                        🌹 {e.name} ({e.primaryKingdom})
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={customAncestralPombagira ?? ''}
                    onChange={(e) => onUpdateAncestralPombagira(e.target.value)}
                    placeholder={`Editar Pombagira (Padrão: ${entityResult.ancestralEntities.pombagiraAncestral?.name || 'Pombagira'})`}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-200 focus:border-purple-500 outline-none"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        <div className="relative">
          <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={entitySearch}
            onChange={(e) => setEntitySearch(e.target.value)}
            placeholder="Buscar guardião do cruzamento por nome, erva, fumo, bebida ou oferenda..."
            className="w-full bg-black border border-zinc-800 rounded-xl pl-9 pr-8 py-2 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500/50"
          />
          {entitySearch && (
            <button
              type="button"
              onClick={() => setEntitySearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-500 hover:text-stone-300 cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>

        {displayedEntities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {displayedEntities.map((ent) => {
              const isExpanded = expandedEntityId === ent.id;
              const isChosen = chosenEntityName === ent.name;
              const isDirectBridge =
                (ent.primaryKingdom === rulingKingdom.id &&
                  ent.secondaryKingdoms.includes(directionKingdom.id)) ||
                (ent.primaryKingdom === directionKingdom.id &&
                  ent.secondaryKingdoms.includes(rulingKingdom.id));

              return (
                <div
                  key={ent.id}
                  className={`bg-black/90 rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isChosen
                      ? 'border-amber-500 ring-1 ring-amber-500/50 shadow-xl'
                      : ent.type === 'exu'
                      ? 'border-red-950 hover:border-red-700/60'
                      : 'border-purple-950 hover:border-purple-700/60'
                  }`}
                >
                  <div
                    className="p-4 cursor-pointer flex flex-col justify-between gap-2"
                    onClick={() => setExpandedEntityId(isExpanded ? null : ent.id)}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            ent.type === 'exu'
                              ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.7)]'
                              : 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.7)]'
                          }`}
                        />
                        <h5 className="text-sm md:text-base font-serif font-bold text-stone-100 tracking-wide">
                          {ent.name}
                        </h5>
                      </div>
                      <span
                        className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded shrink-0 ${
                          ent.type === 'exu'
                            ? 'bg-red-950 text-red-300 border border-red-800/60'
                            : 'bg-purple-950 text-purple-200 border border-purple-800/60'
                        }`}
                      >
                        {ent.type === 'exu' ? 'Exu' : 'Pombagira'}
                      </span>
                    </div>

                    <p className="text-xs text-amber-200/80 font-serif italic line-clamp-1">
                      {ent.meaning}
                    </p>

                    <div className="flex items-center justify-between pt-1 border-t border-zinc-900 text-[10px] font-mono">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {isDirectBridge && (
                          <span className="bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded border border-amber-500/30 font-bold">
                            ✦ Ponte Direta
                          </span>
                        )}
                        <span className="text-stone-500">{ent.primaryKingdom.toUpperCase()}</span>
                      </div>
                      <span className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-0.5">
                        {isExpanded ? 'Recolher' : 'Ver Fundamento'}
                        {isExpanded ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )}
                      </span>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-4 pb-4 pt-2 border-t border-zinc-900 bg-zinc-950/70 space-y-3 text-xs"
                      >
                        <p className="text-stone-300 leading-relaxed font-sans">{ent.description}</p>

                        {(ent.personalityArchetype || ent.ancestralRootRole || ent.oracleVoice) && (
                          <div className="space-y-2 bg-zinc-900/70 p-3 rounded-xl border border-amber-900/30 text-[11px]">
                            {ent.personalityArchetype && (
                              <div>
                                <strong className="text-amber-300 font-mono uppercase block">
                                  Arquétipo de Personalidade:
                                </strong>
                                <span className="text-stone-200 leading-relaxed">
                                  {ent.personalityArchetype}
                                </span>
                              </div>
                            )}
                            {ent.ancestralRootRole && (
                              <div>
                                <strong className="text-purple-300 font-mono uppercase block">
                                  Atuação na Raiz Ancestral & Coroa:
                                </strong>
                                <span className="text-stone-200 leading-relaxed">
                                  {ent.ancestralRootRole}
                                </span>
                              </div>
                            )}
                            {ent.oracleVoice && (
                              <div className="pt-1 border-t border-zinc-800">
                                <strong className="text-red-400 font-mono uppercase block">
                                  Voz Oracular do Guardião:
                                </strong>
                                <span className="text-amber-200 font-serif italic">
                                  "{ent.oracleVoice}"
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="space-y-1.5 bg-black p-3 rounded-xl border border-zinc-900 text-[11px]">
                          <div>
                            <strong className="text-amber-400 font-mono uppercase block">
                              Padê & Firmatura:
                            </strong>
                            <span className="text-stone-200">{ent.offerings}</span>
                          </div>
                          <div>
                            <strong className="text-amber-400 font-mono uppercase block">
                              Bebida & Fumo Ritual:
                            </strong>
                            <span className="text-stone-200">
                              {ent.beverage} • {ent.smoke}
                            </span>
                          </div>
                          <div>
                            <strong className="text-amber-400 font-mono uppercase block">
                              Ervas de Fundamento:
                            </strong>
                            <span className="text-stone-200">{ent.herbs.join(', ')}</span>
                          </div>
                        </div>

                        {onSelectGuardian && (
                          <div className="pt-1 flex justify-end">
                            <button
                              type="button"
                              onClick={() => onSelectGuardian(ent.name, ent)}
                              className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                                isChosen
                                  ? 'bg-amber-500 text-slate-950 shadow-md'
                                  : 'bg-zinc-900 hover:bg-zinc-800 text-amber-300 border border-amber-500/40'
                              }`}
                            >
                              <Star
                                className={`w-3.5 h-3.5 ${
                                  isChosen ? 'fill-slate-950' : 'text-amber-400'
                                }`}
                              />
                              <span>
                                {isChosen
                                  ? 'Guardião Fixado na Mesa do Tata'
                                  : 'Fixar como Guardião Desta Caída'}
                              </span>
                            </button>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-6 text-stone-500 text-xs font-mono">
            Nenhum guardião encontrado com o filtro "{entitySearch}".
          </div>
        )}
      </div>

      {/* REVELAÇÃO DA RAIZ ANCESTRAL DA COROA NA 7ª CAÍDA */}
      {isStep7 && (
        <div className="bg-gradient-to-r from-red-950/60 via-black to-amber-950/50 p-6 md:p-8 rounded-3xl border border-amber-500/60 space-y-5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-amber-900/50 pb-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-7 h-7 text-amber-400 animate-pulse shrink-0" />
              <div>
                <h4 className="text-xl md:text-2xl font-serif font-bold text-amber-300 tracking-wide">
                  👑 Guardiões de Raiz Ancestral & Coroa do Consulente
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
                          🎩 {e.name} ({e.primaryKingdom.toUpperCase()})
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
                          🌹 {e.name} ({e.primaryKingdom.toUpperCase()})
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
