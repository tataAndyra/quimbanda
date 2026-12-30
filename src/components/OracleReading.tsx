import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCw, Dices, CheckCircle2, Compass, Lock, QrCode, Unlock, History, BookOpen, Save, Copy, Download } from 'lucide-react';
import { FlamingSevenStar } from './FlamingSevenStar';
import { exportConsultationPdf } from '../utils/exportConsultationPdf';
import { oracleKingdoms, caidasDefinitions, CastResult, generateCast, getEntitiesForCast, isCoinSpiritual, getMacumbaFundamentoForCast, generateCrossedTableSynthesis, getKingdomShortName, isAllCowriesClosed, getAllClosedCaidaMeaning, getOriginKingdom, buildCaidaReading, formatCaidaReadingText, limparTextoDeLeitura, resolveChosenEntityForCast, buildSeventhCaidaAncestry, formatSeventhCaidaAncestryText, formatSinteseFinalText, formatFullConsultationText, formatarBlocoDeTexto, juntarBlocosDeTexto, DIVISORIA_DESTAQUE } from '../data/oracle';
import { CaidaReadingBlock, ParagrafosLeitura, PossibleEntitiesBlock, SecaoLeitura, SeventhCaidaAncestryBlock } from './OracleCaidaBlocks';
import { ORACLE_OPENING_PRAYER } from '../data/history';
import { QuimbandaBoardGame } from './QuimbandaBoardGame';
import { OracleHistoryModal } from './OracleHistoryModal';
import { OracleStudyGuide } from './OracleStudyGuide';
import { PastReading, AncestralEntity } from '../types';

export interface OracleReadingProps {
  hasSubscription?: boolean;
  canAccessKingdomCombinations?: boolean;
  isAdmin?: boolean;
  onOpenSubscriptionModal?: () => void;
  initialMode?: 'ritual' | 'study' | 'interactive' | 'tata-consultation';
}

export const OracleReading: React.FC<OracleReadingProps> = ({
  hasSubscription = false,
  canAccessKingdomCombinations = false,
  isAdmin = false,
  onOpenSubscriptionModal,
  initialMode
}) => {
  const [completedCaidas, setCompletedCaidas] = useState<CastResult[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(1); // 1 to 7 = step to throw, 8 = complete summary
  const [mode, setMode] = useState<'ritual' | 'study'>(initialMode === 'study' ? 'study' : 'ritual');

  // Área pública do Oráculo: estudo/prévia. Nada aqui redireciona para a Área do Tata.
  useEffect(() => {
    if (initialMode === 'study') {
      setMode('study');
    } else {
      setMode('ritual');
    }
  }, [initialMode]);
  const [studyInitialCaida, setStudyInitialCaida] = useState<number>(1);
  const [isThrowing, setIsThrowing] = useState<boolean>(false);
  const [showPaywall, setShowPaywall] = useState<boolean>(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState<boolean>(false);
  const [justSavedNotice, setJustSavedNotice] = useState<boolean>(false);
  const [showOpeningPrayer, setShowOpeningPrayer] = useState<boolean>(false);
  const [chosenEntitiesByStep, setChosenEntitiesByStep] = useState<Record<number, AncestralEntity | null>>({});

  // Escolhida só vale se estiver nas possibilidades do cast atual
  // (regra antiga); nome velho de outro cruzamento é descartado e
  // volta o sugerido.
  const validatedChosenForCast = (cast: CastResult, idx: number): AncestralEntity | null => {
    const chosen = chosenEntitiesByStep[idx] || null;
    return resolveChosenEntityForCast(
      { ...cast, fallNumber: idx + 1 },
      chosen?.name,
      false
    ).entity;
  };
  const [adminCopyNotice, setAdminCopyNotice] = useState<string | null>(null);

  const handleAdminCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setAdminCopyNotice(label);
    setTimeout(() => setAdminCopyNotice(null), 3000);
  };

  const handleAdminCopyFullReport = (copyTarget: 'client' | 'tata' = 'tata', exportPdf: boolean = false) => {
    if (completedCaidas.length === 0) return;

    const posCount = completedCaidas.filter((c) => c.maioral === 'positive').length;
    const negCount = completedCaidas.filter((c) => c.maioral === 'negative').length;
    const synth = completedCaidas.length === 7 ? generateCrossedTableSynthesis(completedCaidas) : null;

    if (copyTarget === 'client') {
      // 7ª caída não crava ancestral: linhagem + possibilidades a
      // confirmar jogando (1º jogo Exu, 2º jogo Pombagira) + recado final.
      const c7Cast = completedCaidas.length >= 7 ? completedCaidas[6] : null;
      const c7Ancestry = c7Cast ? buildSeventhCaidaAncestry(c7Cast) : null;
      const exuRaiz = c7Ancestry?.maisProximos.exu
        ? `${c7Ancestry.maisProximos.exu.name} (mais próximo do cruzamento, a confirmar no 1º jogo)`
        : 'A confirmar no 1º jogo';
      const pombagiraRaiz = c7Ancestry?.maisProximos.pombagira
        ? `${c7Ancestry.maisProximos.pombagira.name} (mais próxima do cruzamento, a confirmar no 2º jogo)`
        : 'A confirmar no 2º jogo';

      // Hierarquia do texto: título de cada bloco em negrito e caixa
      // alta, sozinho na linha, parágrafos curtos e linha em branco
      // separando os blocos — nada embolado para ler no WhatsApp/PDF.
      // Mesmo gerador da consulta inteira: abre na 1ª caída, síntese
      // curta no fim, sem entidade/recado recolocado antes da leitura.
      const clientLines: string[] =
        completedCaidas.length >= 7
          ? [
              ...formatFullConsultationText(
                completedCaidas.map((cast, idx) => ({
                  ...cast,
                  fallNumber: (caidasDefinitions[idx] || caidasDefinitions[0]).id,
                })),
                { ancestry: c7Ancestry }
              ),
              '',
              DIVISORIA_DESTAQUE,
              `*Ngunzo! Laroyê Exu! Mojubá Pombagira!*`,
              `*Tata Quimbanda Andyrá — Família Ka'auna*`,
            ]
          : [
              `*LEITURA ORACULAR — QUIMBANDA YPYKUÉRA (FAMÍLIA KA'AUNA)*`,
              `*Família Ka'auna — Tata Quimbanda Andyrá · ${new Date().toLocaleDateString('pt-BR')}*`,
              ...completedCaidas.flatMap((cast, idx) => {
                const def = caidasDefinitions[idx] || caidasDefinitions[0];
                const reading = buildCaidaReading({ ...cast, fallNumber: def.id });
                return [
                  '',
                  DIVISORIA_DESTAQUE,
                  `*${def.title.toUpperCase()}*`,
                  DIVISORIA_DESTAQUE,
                  '',
                  ...formatCaidaReadingText(reading),
                ];
              }),
            ];

      if (exportPdf) {
        exportConsultationPdf(clientLines.join('\n'), {
          consultantName: 'Pessoa consultada',
          consultationDate: new Date().toLocaleDateString('pt-BR'),
          consultationReason: 'Consulta das 7 Caídas',
          exuRaiz,
          pombagiraRaiz,
          posCount,
          negCount,
          mode: 'client',
        });
        setAdminCopyNotice('PDF do Cliente baixado!');
        setTimeout(() => setAdminCopyNotice(null), 3000);
        return;
      }

      handleAdminCopyText(clientLines.join('\n'), 'Cópia do Cliente copiada!');
      return;
    }

    // CÓPIA TÉCNICA DO TATA
    const lines: string[] = [
      `*PRONTUÁRIO INTERNO DO TATA — QUIMBANDA YPYKUÉRA (KA'AUNA)* `,
      `==================================================`,
      `• *Data/Hora:* ${new Date().toLocaleString('pt-BR')}`,
      `• *Balanço das Caídas (${completedCaidas.length}/7):* ${posCount} Positivas [+] vs ${negCount} Negativas [−]\n`,
    ];
    completedCaidas.forEach((cast, idx) => {
      const def = caidasDefinitions[idx] || caidasDefinitions[0];
      const isClosed = isAllCowriesClosed(cast);
      const rKing = getOriginKingdom(cast);
      const dKing = oracleKingdoms[cast.tridentDirection] || oracleKingdoms[7];
      const mac = getMacumbaFundamentoForCast({ ...cast, fallNumber: def.id });
      const entInfo = getEntitiesForCast(cast);
      const chosenEnt = validatedChosenForCast(cast, idx);
      lines.push(
        `==================================================`,
        `*${def.id}ª CAÍDA — ${(def.theme || def.title).toUpperCase()}*`,
        `• *Reino de Origem:* ${isClosed ? `Todos os búzios fechados — reino regente do tridente: ${rKing.name}` : `${rKing.name} (${cast.openCowries} búzios)`} ➔ *Tridente:* ${dKing.name} (Princípio: ${dKing.principle} — ${dKing.movement})`,
        ...(isClosed
          ? [`• *Todos os búzios fechados:* ${getAllClosedCaidaMeaning(def.id, cast.maioral)}`]
          : []),
        `• *Búzio Negro (Maioral):* ${cast.maioral === 'positive' ? 'POSITIVO [+] (Firmeza)' : 'NEGATIVO [−] (Corte / Ebó)'}`,
        `• *Polaridade:* ${cast.polarity === 'exu' ? 'Direita/Acima — Exu' : 'Esquerda/Abaixo — Pombagira'} | *Moeda:* ${isCoinSpiritual(cast.coin) ? 'Cara (Espiritual)' : 'Coroa (Material)'}`,
        `• *Guardião Regente:* ${chosenEnt ? `${chosenEnt.name} (${chosenEnt.primaryKingdom})` : 'Legião do Reino'}`,
        `\n*[RECEITUÁRIO DE CHÃO — ${mac.tipoOperacao}]*`,
        `• *Local de Arriada:* ${mac.localDeEntrega}`,
        `• *Base de Padê / Elementos:* ${mac.padeEMaterial}`,
        `• *Toque do Cruzamento:* ${mac.complementoDoCruzamento}`,
        `• *Ato Litúrgico da Caída:* ${mac.atoLiturgicoDaCaida}`,
        `• *Ervas de Bate-Folha:* ${mac.ervasRecommendadas.join(', ')}`,
        `• *Banho & Defumação:* ${mac.banhoEDefumacao}\n`
      );
    });
    if (synth) {
      lines.push(
        `==================================================`,
        `*${synth.overallVerdictTitle}*`,
        `• *Veredito:* ${synth.overallVerdictSummary}`,
        `1. *${synth.headVsDemandDiagnosis.title}:* ${synth.headVsDemandDiagnosis.analysis}`,
        `2. *${synth.loveAndGoldDiagnosis.title}:* ${synth.loveAndGoldDiagnosis.analysis}`,
        `3. *${synth.bodyAndHealthDiagnosis.title}:* ${synth.bodyAndHealthDiagnosis.analysis}`,
        `4. *${synth.ancestralCrownEcho.title}:* ${synth.ancestralCrownEcho.analysis}`,
        `\n*Ordem Sacerdotal de Execução:*`
      );
      synth.priorityOrder.forEach((p) => {
        lines.push(`• *${p.title}:* ${p.instruction}`);
      });
    }
    handleAdminCopyText(lines.join('\n'), 'Cópia Completa do Tata copiada!');
  };

  const activeCast = completedCaidas.length > 0 ? completedCaidas[completedCaidas.length - 1] : null;

  // Modo gratuito: estudo público liberado; a prévia do jogo para nas 6 primeiras caídas
  useEffect(() => {
    if (!hasSubscription) {
      if (completedCaidas.length > 6) {
        setCompletedCaidas(prev => prev.slice(0, 6));
      }
      if (currentStep > 7) {
        setCurrentStep(7);
      }
    }
    if (!isAdmin && isHistoryModalOpen) {
      setIsHistoryModalOpen(false);
    }
  }, [hasSubscription, isAdmin, mode, completedCaidas.length, currentStep, isHistoryModalOpen]);

  const saveReadingToDatabase = (allCasts: CastResult[]) => {
    if (!isAdmin) return;
    try {
      const newReading: PastReading = {
        id: "reading-" + Date.now(),
        timestamp: new Date().toISOString(),
        question: `Consulta das ${allCasts.length} Caídas`,
        totalCaidas: allCasts.length,
        caidasSummary: allCasts.map((c, i) => ({
          step: i + 1,
          title: caidasDefinitions[i]?.title || `Caída ${i + 1}`,
          rulingKingdom: getOriginKingdom(c).name,
          directionKingdom: oracleKingdoms[c.tridentDirection]?.name || "Direção",
          openCowries: c.openCowries,
          maioral: c.maioral
        })),
        // 7ª caída não determina quem são os ancestrais: não gravar a
        // ponte mais próxima como Exu/Pombagira ancestral da pessoa.
        ancestralExu: undefined,
        ancestralPombagira: undefined
      };

      const existing = localStorage.getItem("ypykuera-readings");
      const parsed = existing ? JSON.parse(existing) : [];
      const updated = [newReading, ...(Array.isArray(parsed) ? parsed : [])];
      localStorage.setItem("ypykuera-readings", JSON.stringify(updated));
      setJustSavedNotice(true);
      setTimeout(() => setJustSavedNotice(false), 4000);
    } catch (e) {
      console.error("Erro ao salvar no banco local:", e);
    }
  };

  const handleThrowNextStep = () => {
    if (currentStep > 7 || isThrowing) return;

    if (currentStep === 7 && !hasSubscription) {
      setShowPaywall(true);
      return;
    }

    setIsThrowing(true);
    setTimeout(() => {
      const newCast: CastResult = {
        ...generateCast(),
        fallNumber: currentStep
      };

      const nextCompleted = [...completedCaidas, newCast];
      // Cast novo nesta etapa: escolha velha não entra no cruzamento novo.
      setChosenEntitiesByStep((prev) => {
        const next = { ...prev };
        delete next[currentStep - 1];
        delete next[currentStep];
        return next;
      });
      setCompletedCaidas(nextCompleted);
      setIsThrowing(false);

      if (currentStep < 7) {
        setCurrentStep(prev => prev + 1);
      } else {
        setCurrentStep(8); // Completed all 7 caídas
        if (isAdmin) {
          saveReadingToDatabase(nextCompleted);
        }
      }
    }, 600);
  };

  const handleRestartRitual = () => {
    setCompletedCaidas([]);
    setChosenEntitiesByStep({});
    setCurrentStep(1);
    setMode('ritual');
  };

  const handleUpdateRitualCast = (updated: CastResult) => {
    // Troca de cast no tabuleiro: escolha do cruzamento antigo sai.
    setChosenEntitiesByStep((prev) => {
      const next = { ...prev };
      const idx = Math.max(0, completedCaidas.length - 1);
      delete next[idx];
      delete next[idx + 1];
      return next;
    });
    setCompletedCaidas(prev => {
      if (prev.length === 0) {
        return [{ ...updated, fallNumber: 1 }];
      }
      const copy = [...prev];
      copy[copy.length - 1] = {
        ...updated,
        fallNumber: copy[copy.length - 1].fallNumber || copy.length
      };
      return copy;
    });
  };

  const renderCaidaCard = (cast: CastResult, idx: number) => {
    const definition = caidasDefinitions[idx] || caidasDefinitions[0];
    const isClosed = isAllCowriesClosed(cast);
    const rulingKingdom = getOriginKingdom(cast);
    const directionKingdom = oracleKingdoms[cast.tridentDirection] || oracleKingdoms[1];
    const entityResult = getEntitiesForCast(cast);
    const isStep7 = definition.id === 7;
    const isPositive = cast.maioral === 'positive';
    const isSpiritual = isCoinSpiritual(cast.coin);
    const reading = buildCaidaReading({ ...cast, fallNumber: definition.id });
    const rawChosen = chosenEntitiesByStep[idx] || null;
    const currentChosen =
      rawChosen &&
      resolveChosenEntityForCast({ ...cast, fallNumber: definition.id }, rawChosen.name, false)
        .discardedStaleName
        ? null
        : rawChosen;

    return (
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: idx * 0.1 }}
        className="bg-zinc-950/80 border border-zinc-700/80 rounded-3xl p-5 md:p-8 shadow-[0_0_20px_rgba(0,0,0,0.4)] space-y-8"
      >
        <div className="space-y-4 border-b-2 border-amber-800/60 pb-5">
          <div className="space-y-2.5">
            <span className="inline-block text-[11px] font-mono uppercase tracking-[0.18em] bg-amber-950 text-amber-300 px-3 py-1 rounded border border-amber-700/70 font-bold">
              Caída {definition.id} de 7
            </span>
            <h3 className="text-2xl md:text-[30px] font-bold font-serif leading-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
              {definition.title}
            </h3>
            <p className="text-sm md:text-[15px] leading-relaxed text-stone-300">{definition.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 flex items-center gap-2">
              <Dices className="w-4 h-4 text-amber-500" />
              <span className="text-amber-500 font-bold font-mono">
                {isClosed
                  ? `Todos fechados (reino do tridente: ${getKingdomShortName(rulingKingdom.name)})`
                  : `${cast.openCowries} Abertos (${getKingdomShortName(rulingKingdom.name)})`}
              </span>
            </div>
            <div className={`px-3 py-1 rounded-full border flex items-center gap-2 ${isPositive ? 'bg-emerald-950/30 border-emerald-900/50' : 'bg-red-950/30 border-red-900/50'}`}>
              {isPositive ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <FlamingSevenStar size={16} showBorder={false} />}
              <span className={`font-bold font-mono ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
                Búzio Negro: {isPositive ? 'Maioral (+) Aberto' : 'Maioral (−) Fechado'}
              </span>
            </div>
            <div className="px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/50 flex items-center gap-1.5 text-purple-300 font-mono text-xs">
              <span>{isSpiritual ? 'Moeda: Cara (Espiritual)' : 'Moeda: Coroa (Material)'}</span>
            </div>
          </div>
        </div>

        {hasSubscription ? (
          <CaidaReadingBlock reading={reading} />
        ) : (
          <div className="bg-zinc-900/40 p-5 md:p-7 rounded-2xl border border-zinc-800/80 space-y-5">
            <h4 className="text-sm md:text-base font-extrabold uppercase tracking-[0.18em] text-amber-300">
              Prévia desta caída ({definition.theme})
            </h4>
            {reading.blocos[0] && (
              <SecaoLeitura titulo={reading.blocos[0].titulo} texto={reading.blocos[0].texto} />
            )}
            <p className="text-sm text-stone-300 leading-[1.75] border-t border-zinc-800 pt-4">
              Prévia honesta: aqui só o primeiro bloco. A leitura completa — Maioral,
              previsão dos dois lados, o que fazer e fundamento — e as entidades possíveis
              deste cruzamento abrem no plano completo.
            </p>
          </div>
        )}

        {!hasSubscription ? (
          <div className="bg-gradient-to-r from-red-950/30 via-black to-amber-950/30 p-5 rounded-2xl border border-red-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-red-950/60 border border-red-800/50 shrink-0">
                <Lock className="w-5 h-5 text-amber-400" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm md:text-base font-serif font-bold text-amber-300">
                  Entidades possíveis e leitura completa desta caída estão fechadas
                </h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Você está na <strong className="text-stone-200">prévia de 6 caídas</strong>. O jogo completo abre no plano Anual: os Exus e as Pombagiras possíveis neste cruzamento ({rulingKingdom.name} × {directionKingdom.name}), a leitura completa de cada caída e a 7ª caída, da raiz ancestral.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowPaywall(true)}
              className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:brightness-110 text-black font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              <span>Desbloquear Oráculo</span>
            </button>
          </div>
        ) : (
          <PossibleEntitiesBlock
            title={`Entidades possíveis: ${rulingKingdom.name} × ${directionKingdom.name}`}
            subtitle={
              isStep7
                ? 'Lista completa das possibilidades deste cruzamento, na ordem de proximidade: pontes diretas, quem nasce em cada reino e quem é ligado pelo fundamento secundário. A 7ª caída mostra a linhagem e as possibilidades, mas não determina quem são os ancestrais: 1º jogo confirma quem é o Exu. 2º jogo confirma quem é a Pombagira.'
                : `Quem tem ligação com os dois fundamentos desta caída: ponte direta, quem nasce em cada reino e quem é ligado a um deles pelo fundamento secundário. É desta lista que sai quem responde na ${definition.title}.`
            }
            exus={entityResult.crossingExus}
            pombagiras={entityResult.crossingPombagiras}
            exuPrimaryKey={entityResult.primaryKingdomKey}
            exuCrossedKey={entityResult.crossedKingdomKey}
            pombagiraPrimaryKey={entityResult.primaryKingdomKey}
            pombagiraCrossedKey={entityResult.crossedKingdomKey}
            chosenName={currentChosen?.name || null}
            onChoose={(ent) => setChosenEntitiesByStep({ ...chosenEntitiesByStep, [idx]: ent })}
            chooseLabel="Escolher nesta caída"
            chosenLabel="Escolhido nesta caída"
          />
        )}

        {/* 3. 7ª CAÍDA: LINHAGEM, POSSIBILIDADES A CONFIRMAR E, NO FINAL, O QUE OS ANCESTRAIS QUEREM DIZER */}
        {hasSubscription && isStep7 && (
          <SeventhCaidaAncestryBlock ancestry={buildSeventhCaidaAncestry(cast)} />
        )}
      </motion.div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 relative">
      <AnimatePresence>
        {showPaywall && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-950 max-w-lg w-full rounded-3xl border border-red-900/50 shadow-2xl overflow-hidden relative"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-600 via-amber-500 to-red-600" />
              <div className="p-8 space-y-6">
                <div className="w-16 h-16 bg-red-950/50 rounded-full flex items-center justify-center mx-auto border border-red-900/30 shadow-inner">
                  <Lock className="w-8 h-8 text-red-500" />
                </div>
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-serif font-bold text-amber-300">O jogo completo abre no plano Anual</h2>
                  <p className="text-stone-400 text-sm leading-relaxed">
                    No Anual você joga as <strong className="text-stone-200">7 caídas inteiras</strong>, com a 7ª caída da raiz ancestral e da coroa, o jeito de cabeça, o exame de cada caída e o acervo dos 7 Reinos.
                  </p>
                </div>
                
                <div className="bg-black p-5 rounded-2xl border border-zinc-900 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <span className="text-stone-300 font-medium font-serif">Plano Anual: Oráculo completo e 7ª caída</span>
                    <span className="text-amber-400 font-bold text-sm">Chave Oficial</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-stone-300">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> 7ª caída aberta: linhagem, possibilidades a confirmar e o que os ancestrais querem dizer</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Leitura completa de cada caída e entidades possíveis de cada cruzamento</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Exame das 7 caídas e síntese do jogo inteiro</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> 7 Reinos, 28 Matrizes de Cruzamento, Entidades, Ervas e Dicionário</li>
                  </ul>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href="https://wa.me/5551995749630?text=Ol%C3%A1%20Tata%20Andyr%C3%A1%2C%20desejo%20adquirir%20acesso%20ao%20Or%C3%A1culo%20e%20Grim%C3%B3rio%20Quimbanda%20Ypyku%C3%A9ra%20e%20receber%20minha%20chave%20oficial!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:brightness-110 text-slate-950 font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] shadow-xl text-xs uppercase tracking-wider"
                  >
                    <QrCode className="w-4 h-4 fill-black text-black" />
                    Comprar Acesso via WhatsApp: (51) 99574-9630
                  </a>
                  
                  {onOpenSubscriptionModal && (
                    <button
                      onClick={() => {
                        setShowPaywall(false);
                        onOpenSubscriptionModal();
                      }}
                      className="w-full py-2.5 px-4 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      <Unlock className="w-4 h-4 text-amber-400" />
                      Ver Todos os Planos ou Inserir Chave
                    </button>
                  )}

                  <button
                    onClick={() => setShowPaywall(false)}
                    className="w-full py-2 text-stone-500 hover:text-stone-300 text-xs font-medium transition-colors"
                  >
                    Agora não, voltar ao tabuleiro
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Barra de Progresso e Navegação das 7 Caídas */}
      <div className="bg-black p-4 rounded-3xl border border-zinc-900 shadow-2xl space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <FlamingSevenStar size={20} showBorder={false} />
            <span className="text-stone-100 font-serif text-lg font-bold">Oráculo Tradicional Quimbanda Ypykuéra</span>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <button
              onClick={() => setMode('ritual')}
              className={`text-xs px-3.5 py-1.5 rounded-xl border font-medium flex items-center gap-1.5 transition-all ${
                mode === 'ritual'
                  ? 'bg-red-950 text-red-200 border-red-500/70 shadow-md ring-1 ring-red-500/40 font-bold'
                  : 'bg-zinc-950 text-stone-300 hover:bg-zinc-900 border-zinc-800'
              }`}
            >
              <FlamingSevenStar size={16} showBorder={false} />
              <span>{hasSubscription ? '1. Consulta completa (7 Caídas)' : '1. Prévia do Jogo (6 Caídas)'}</span>
            </button>

            <button
              onClick={() => {
                setStudyInitialCaida(1);
                setMode('study');
              }}
              className={`text-xs px-3.5 py-1.5 rounded-xl border font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                mode === 'study'
                  ? 'bg-amber-950 text-amber-200 border-amber-500/70 shadow-md ring-1 ring-amber-500/40 font-bold'
                  : 'bg-zinc-950 text-amber-400 hover:bg-zinc-900 border-amber-900/40'
              }`}
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>2. Estudo das 7 Caídas (como funciona)</span>
            </button>

            <button
              onClick={() => setShowOpeningPrayer(!showOpeningPrayer)}
              className={`text-xs px-3.5 py-1.5 rounded-xl border font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                showOpeningPrayer
                  ? 'bg-red-900/60 text-amber-200 border-amber-500/70 shadow-md'
                  : 'bg-zinc-950 text-amber-300 hover:bg-zinc-900 border-amber-800/50'
              }`}
              title="Reza de Abertura da Mesa Oracular Ka'auna (Fundamento Dikenga, Kalunga-Mpambu e Anguéra)"
            >
              <FlamingSevenStar size={14} showBorder={false} />
              <span>Reza de Abertura</span>
            </button>

            {isAdmin && (
              <button
                onClick={() => setIsHistoryModalOpen(true)}
                className="text-xs bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 px-3.5 py-1.5 rounded-xl border border-amber-500/30 transition-colors font-medium flex items-center gap-1.5 shadow-sm ml-auto cursor-pointer"
                title="Admin: consultas salvas"
              >
                <History className="w-4 h-4 text-amber-400" />
                <span>Banco Admin</span>
              </button>
            )}

            {mode === 'ritual' && completedCaidas.length > 0 && (
              <button
                onClick={handleRestartRitual}
                className="text-xs bg-red-950/60 hover:bg-red-900/80 text-red-200 px-3 py-1.5 rounded-xl border border-red-900/60 transition-colors font-medium flex items-center gap-1"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
            )}
          </div>
        </div>

        {/* PAINEL EXPANSÍVEL DA REZA SACERDOTAL DE ABERTURA DA MESA ORACULAR (FUNDAMENTOS KA'AUNA) */}
        <AnimatePresence>
          {showOpeningPrayer && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-gradient-to-br from-red-950/40 via-zinc-950 to-black p-5 rounded-2xl border border-amber-700/50 space-y-4 mt-2">
                <div className="flex items-start justify-between gap-3 border-b border-amber-900/40 pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                      Liturgia de Abertura & Consagração de Mesa
                    </span>
                    <h4 className="text-base md:text-lg font-serif font-bold text-amber-200">
                      {ORACLE_OPENING_PRAYER.title}
                    </h4>
                    <p className="text-xs text-stone-400 font-serif italic">
                      {ORACLE_OPENING_PRAYER.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {isAdmin && (
                      <button
                        onClick={() =>
                          handleAdminCopyText(
                            `${ORACLE_OPENING_PRAYER.title}\n${ORACLE_OPENING_PRAYER.subtitle}\n\nPreparação:\n${ORACLE_OPENING_PRAYER.preparationSteps.join('\n')}\n\nReza:\n${ORACLE_OPENING_PRAYER.prayerText}`,
                            'Reza de Abertura copiada!'
                          )
                        }
                        className="text-xs text-amber-300 hover:text-amber-200 font-mono px-2.5 py-1 rounded bg-amber-950/60 border border-amber-500/50 flex items-center gap-1 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copiar Reza
                      </button>
                    )}
                    <button
                      onClick={() => setShowOpeningPrayer(false)}
                      className="text-xs text-stone-400 hover:text-stone-200 font-mono px-2 py-1 rounded bg-black/60 border border-zinc-800 cursor-pointer"
                    >
                      Fechar ✕
                    </button>
                  </div>
                </div>

                <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-900 text-xs text-stone-300 space-y-1.5 leading-relaxed">
                  <strong className="text-amber-400 font-mono uppercase text-[10px] block mb-1">
                    Rito de Preparação antes do 1º Lançamento:
                  </strong>
                  {ORACLE_OPENING_PRAYER.preparationSteps.map((step, sIdx) => (
                    <p key={sIdx}>{step}</p>
                  ))}
                </div>

                <div className="bg-black/90 p-5 rounded-2xl border border-red-900/50 space-y-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 font-bold block">
                    Invocação de Abertura (Falar diante da Vela, do Marafo, do Petum e dos Búzios):
                  </span>
                  <div className="font-serif text-sm md:text-base text-amber-100/95 italic leading-relaxed border-l-2 border-amber-500/70 pl-4 whitespace-pre-line">
                    {ORACLE_OPENING_PRAYER.prayerText}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {isAdmin && justSavedNotice && (
          <div className="bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 px-4 py-2 rounded-xl text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Esta consulta de 7 Caídas foi salva nos registros do Admin!</span>
          </div>
        )}

        {/* Indicadores de Passo da Sequência Sagrada (Visíveis no Modo Ritual) */}
        {mode === 'ritual' && (
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 pt-1">
            {caidasDefinitions.map((def, idx) => {
              const isCompleted = completedCaidas.length > idx;
              const isCurrent = currentStep === def.id;
              const isLockedStep = !hasSubscription && def.id === 7;

              return (
                <div
                  key={def.id}
                  onClick={() => {
                    setStudyInitialCaida(def.id);
                    setMode('study');
                  }}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl border text-center transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-red-950/80 border-red-500 text-amber-300 ring-2 ring-red-500/40'
                      : isCompleted
                      ? 'bg-zinc-950 border-emerald-900/80 text-emerald-400 hover:border-emerald-500'
                      : 'bg-black border-zinc-900/80 text-stone-500 opacity-60 hover:opacity-100'
                  }`}
                  title={`Caída ${def.id}: ${def.title} (Clique para estudar)`}
                >
                  <span className="text-[10px] font-mono font-bold flex items-center gap-1">
                    {isLockedStep && <Lock className="w-2.5 h-2.5 text-amber-400" />}
                    CAÍDA {def.id}
                  </span>
                  <span className="text-[9px] font-serif truncate max-w-full hidden sm:block">{def.title.split(':')[1]?.trim() || def.title}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {mode === 'study' ? (
        <OracleStudyGuide
          initialCaida={studyInitialCaida}
          canAccessKingdomCombinations={canAccessKingdomCombinations}
          onOpenSubscriptionModal={onOpenSubscriptionModal}
          onGoToRitual={() => setMode('ritual')}
        />
      ) : (
        /* MODO RITUAL PASSO A PASSO */
        <div className="space-y-8">
          {/* O TABULEIRO CIRCULAR CENTRALIZADO */}
          <div className="w-full flex flex-col items-center bg-black py-4 border border-zinc-900/80 rounded-3xl shadow-2xl">
            <QuimbandaBoardGame
              currentCast={activeCast || undefined}
              onCastComplete={(newCast) => handleUpdateRitualCast(newCast)}
              onUpdateCast={(newCast) => handleUpdateRitualCast(newCast)}
              isInteractiveMode={false}
              allowManualDirectClick={false}
              stepNumber={currentStep <= 7 ? currentStep : 7}
              isThrowing={isThrowing}
              hasSubscription={hasSubscription}
              onRequireSubscription={() => setShowPaywall(true)}
            />

            {/* BOTÃO PRINCIPAL DE AÇÃO PASSO A PASSO (1 A 7) */}
            <div className="mt-6 w-full max-w-md px-4">
              {currentStep <= 7 ? (
                currentStep === 7 && !hasSubscription ? (
                  /* BOTÃO DE BLOQUEIO PROTETIVO NA 7ª CAÍDA */
                  <button
                    onClick={() => setShowPaywall(true)}
                    className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-serif text-base md:text-lg font-bold tracking-wide shadow-2xl border transition-all bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-slate-950 border-amber-300 shadow-amber-950/80 cursor-pointer animate-pulse hover:scale-[1.02]"
                  >
                    <Lock className="w-6 h-6 text-black" />
                    <span>DESBLOQUEAR 7ª CAÍDA (LINHAGEM E ANCESTRALIDADE)</span>
                  </button>
                ) : (
                  <button
                    onClick={handleThrowNextStep}
                    disabled={isThrowing}
                    className={`w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-serif text-base md:text-lg font-bold tracking-wide shadow-2xl border transition-all ${
                      isThrowing
                        ? 'bg-zinc-900 text-stone-500 border-zinc-800 cursor-not-allowed animate-pulse'
                        : 'bg-gradient-to-r from-red-800 via-red-700 to-amber-700 hover:from-red-700 hover:to-amber-600 text-white border-amber-500/40 hover:scale-[1.02] shadow-red-950/80'
                    }`}
                  >
                    <FlamingSevenStar size={24} showBorder={false} className="animate-pulse" />
                    <span>
                      {isThrowing
                        ? 'Jogando os búzios...'
                        : `JOGAR BÚZIOS DA CAÍDA ${currentStep}: ${caidasDefinitions[currentStep - 1].title}`}
                    </span>
                  </button>
                )
              ) : (
                <div className="text-center p-4 bg-emerald-950/40 border border-emerald-900 rounded-2xl space-y-2">
                  <div className="flex items-center justify-center gap-2 text-emerald-400 font-serif font-bold text-lg">
                    <CheckCircle2 className="w-6 h-6" />
                    <span>As 7 Caídas Rituais Foram Concluídas!</span>
                  </div>
                  <p className="text-xs text-stone-300">
                    O relatório completo abaixo consolida a regência de todos os guardiões e caminhos revelados nesta consulta.
                  </p>
                  <button
                    onClick={handleRestartRitual}
                    className="mt-2 text-xs bg-red-900 hover:bg-red-800 text-white px-5 py-2 rounded-xl transition-all font-semibold inline-flex items-center gap-2"
                  >
                    <RotateCw className="w-4 h-4" /> Nova Leitura de 7 Caídas
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* FLUXO DO RELATÓRIO CONSTRUÍDO ETAPA POR ETAPA (1 > 2 > 3 > 4 > 5 > 6 > 7) */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-900 pb-3">
              <h3 className="text-xl font-serif text-stone-100 font-bold flex items-center gap-2">
                <Compass className="w-5 h-5 text-amber-500" />
                <span>Relatório Ritual das Caídas Reveladas ({completedCaidas.length}/7)</span>
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                {isAdmin && completedCaidas.length > 0 && (
                  <>
                    <button
                      onClick={() => saveReadingToDatabase(completedCaidas)}
                      className="text-xs bg-amber-500 hover:bg-amber-400 text-black px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                      title="Salvar esta leitura no Banco de Consultas"
                    >
                      <Save className="w-3.5 h-3.5 text-black" />
                      <span>Salvar Consulta</span>
                    </button>
                    <button
                      onClick={() => handleAdminCopyFullReport('client', true)}
                      className="text-xs bg-gradient-to-r from-amber-500 to-yellow-500 hover:brightness-110 text-black px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                      title="Baixar PDF limpo, legível e organizado para enviar ao Cliente"
                    >
                      <Download className="w-3.5 h-3.5 text-black" />
                      <span>PDF p/ Cliente</span>
                    </button>
                    <button
                      onClick={() => handleAdminCopyFullReport('client')}
                      className="text-xs bg-emerald-700 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-xl border border-emerald-500/50 font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                      title="Copiar relatório limpo e organizado para enviar ao Cliente no WhatsApp"
                    >
                      <Copy className="w-3.5 h-3.5 text-emerald-200" />
                      <span>1. Copiar p/ Cliente (WhatsApp)</span>
                    </button>
                    <button
                      onClick={() => handleAdminCopyFullReport('tata')}
                      className="text-xs bg-zinc-900 hover:bg-zinc-800 text-amber-300 px-3 py-1.5 rounded-xl border border-amber-500/40 font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                      title="Copiar prontuário completo do Tata"
                    >
                      <Copy className="w-3.5 h-3.5 text-amber-400" />
                      <span>{adminCopyNotice || '2. Copiar p/ Mim (Tata)'}</span>
                    </button>
                  </>
                )}
                {completedCaidas.length > 0 && (
                  <span className="text-xs text-stone-400 font-mono">
                    Caída {completedCaidas.length} de 7 concluída
                  </span>
                )}
              </div>
            </div>

            {completedCaidas.length === 0 ? (
              <div className="p-8 text-center bg-black border border-zinc-900 rounded-3xl space-y-3">
                <FlamingSevenStar size={32} showBorder={false} className="mx-auto opacity-60" />
                <h4 className="text-stone-300 font-serif font-semibold text-lg">O Jogo Está Pronto para Começar</h4>
                <p className="text-stone-400 text-xs max-w-md mx-auto leading-relaxed">
                  Clique no botão vermelho acima para jogar a 1ª caída (Personalidade & Estado Atual). A cada jogada, a leitura da caída aparece aqui.
                </p>
              </div>
            ) : (
              <div className="space-y-10">
                {completedCaidas.map((cast, idx) => renderCaidaCard(cast, idx))}

                {/* Síntese curta no fim, igual à do texto da consulta */}
                {hasSubscription && completedCaidas.length === 7 && (() => {
                  const synthesis = generateCrossedTableSynthesis(completedCaidas);
                  if (!synthesis) return null;
                  const linhas = formatSinteseFinalText(
                    synthesis,
                    completedCaidas.map((cast, idx) => ({
                      ...cast,
                      fallNumber: (caidasDefinitions[idx] || caidasDefinitions[0]).id,
                    }))
                  ).filter((l) => l && !l.startsWith('━'));
                  return (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gradient-to-br from-amber-950/40 via-black to-red-950/40 border-2 border-amber-500/70 rounded-3xl p-6 md:p-9 space-y-4 shadow-2xl"
                    >
                      {linhas.map((linha, i) =>
                        linha.startsWith('*') ? (
                          <h3 key={i} className="text-base md:text-lg font-extrabold uppercase tracking-[0.12em] text-amber-200">
                            {linha.replace(/\*/g, '')}
                          </h3>
                        ) : (
                          <ParagrafosLeitura key={i} texto={linha} />
                        )
                      )}
                    </motion.div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Oracle History / Records Database Modal (Admin Only) */}
      {isAdmin && (
        <OracleHistoryModal
          isOpen={isHistoryModalOpen}
          onClose={() => setIsHistoryModalOpen(false)}
        />
      )}
    </div>
  );
};
