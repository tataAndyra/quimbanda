// ============================================================================
// QUIMBANDA YPYKUÉRA — ATENDIMENTO DO TATA & ORÁCULO INTERATIVO
// Tela única, limpa e sem repetições: Ficha do Consulente, Tabuleiro 2D Interativo,
// Leitura Completa de cada Caída, Dossiê Sacerdotal 100% fiel às Caídas e Apoio.
// ============================================================================

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Flame,
  ShieldCheck,
  Save,
  Trash2,
  Copy,
  RotateCw,
  Search,
  Clock,
  User,
  FileText,
  Send,
  ChevronRight,
  Dices,
  Edit3,
  X,
  AlertTriangle,
  Sparkle,
  Compass,
  Leaf,
  Download,
} from 'lucide-react';
import { exportConsultationPdf } from '../utils/exportConsultationPdf';
import {
  oracleKingdoms,
  caidasDefinitions,
  generateCast,
  CastResult,
  getEntitiesForCast,
  isCoinSpiritual,
  getGeometricPolarity,
  getConsolidatedCaidaInsight,
  getMacumbaFundamentoForCast,
  generateCrossedTableSynthesis,
  getKingdomCombinationByKeys,
  normalizeKingdomKey,
  getKingdomShortName,
} from '../data/oracle';
import { kingdoms as catalogKingdoms } from '../data/kingdoms';
import { entities as ancestralEntities } from '../data/entities';
import { herbsData } from '../data/herbs';
import {
  getTataPrescriptionForCaida,
  TataPrescriptionItem,
} from '../data/tataPrescriptions';
import { ORACLE_OPENING_PRAYER } from '../data/history';
import { QuimbandaBoardGame } from './QuimbandaBoardGame';
import { TataCaidaFullOracleCard } from './TataCaidaFullOracleCard';
import { TataCrossedTableSynthesis } from './TataCrossedTableSynthesis';
import { TataCaidaEntry, TataConsultationRecord, AncestralEntity } from '../types';
import {
  YPYKUERA_INTELLIGENCE_CODEX,
  generateCompleteCaidaExamination,
} from '../data/tataMasterCodex';

interface TataConsultationStudioProps {
  onClose?: () => void;
  isAdmin?: boolean;
  onOpenAdminModal?: () => void;
}

const STORAGE_KEY = 'ypykuera-tata-consultations';

// Calcula a prescrição unificada exata (100% fiel ao Reino de Origem, Cruzamento do Tridente, Moeda, Macumba da Caída e Guardião)
function computeUnifiedPrescription(c: TataCaidaEntry): TataPrescriptionItem {
  const cast: CastResult = {
    fallNumber: c.stepNumber,
    openCowries: c.openCowries,
    maioral: c.maioral,
    coin: c.coinFace === 'cara' ? 'espiritual' : 'material',
    polarity: c.polarity,
    tridentDirection: c.tridentDirection,
  };

  const macumba = getMacumbaFundamentoForCast(cast, c.chosenEntity);
  const entitiesInfo = getEntitiesForCast(cast);
  const explicitEntity = c.chosenEntity
    ? ancestralEntities.find((e) => e.name.toLowerCase() === c.chosenEntity!.trim().toLowerCase()) || null
    : null;
  const customPolEntityName =
    c.polarity === 'exu' ? c.customAncestralExu?.trim() : c.customAncestralPombagira?.trim();
  const customPolEntity = customPolEntityName
    ? ancestralEntities.find((e) => e.name.toLowerCase() === customPolEntityName.toLowerCase()) || null
    : null;
  const fallbackEntity =
    c.polarity === 'exu'
      ? customPolEntity || entitiesInfo.ancestralEntities.exuAncestral
      : customPolEntity || entitiesInfo.ancestralEntities.pombagiraAncestral;
  const activeEntity = explicitEntity || fallbackEntity || null;
  const finalEntityName =
    c.chosenEntity?.trim() ||
    customPolEntityName ||
    activeEntity?.name ||
    '';

  return getTataPrescriptionForCaida(
    c.stepNumber,
    c.title,
    c.rulingKingdomKey,
    c.rulingKingdomName,
    c.maioral,
    c.polarity,
    {
      directionKingdomKey: c.directionKingdomKey,
      directionKingdomName: c.directionKingdomName,
      coinFace: c.coinFace,
      chosenEntityName: finalEntityName,
      chosenEntityDetails: activeEntity
        ? {
            name: finalEntityName || activeEntity.name,
            offerings: activeEntity.offerings,
            beverage: activeEntity.beverage,
            smoke: activeEntity.smoke,
            herbs: activeEntity.herbs || [],
          }
        : null,
      macumbaFundamento: macumba,
    }
  );
}

function createInitialCaidas(): TataCaidaEntry[] {
  return caidasDefinitions.map((def) => {
    const defaultRuling = def.id <= 7 ? def.id : 1;
    const defaultDirection = def.id <= 7 ? def.id : 1;
    const rulingKey = oracleKingdoms[defaultRuling]?.id || 'encruzilhada';
    const directionKey = oracleKingdoms[defaultDirection]?.id || 'encruzilhada';
    const rulingName = oracleKingdoms[defaultRuling]?.name || 'Reino';
    const directionName = oracleKingdoms[defaultDirection]?.name || 'Direção';
    const initialPolarity = getGeometricPolarity(defaultDirection);

    const entry: TataCaidaEntry = {
      stepNumber: def.id,
      title: def.title,
      theme: def.theme,
      isMounted: true,
      openCowries: defaultRuling,
      rulingKingdomKey: rulingKey,
      rulingKingdomName: rulingName,
      tridentDirection: defaultDirection,
      directionKingdomKey: directionKey,
      directionKingdomName: directionName,
      maioral: 'positive',
      coinFace: 'coroa',
      polarity: initialPolarity,
      chosenEntity: '',
      customAncestralExu: '',
      customAncestralPombagira: '',
      sacerdotalNotes: '',
    };

    const presc = computeUnifiedPrescription(entry);
    entry.chosenEntity = presc.chosenEntityName || '';
    entry.prescription = {
      operationType: presc.maioral === 'positive' ? 'Firmeza de Ngunzo' : 'Ebó de Corte',
      deliveryLocation: presc.localDeEntrega,
      padeBase: presc.oferendaPade,
      crossingTouch: presc.complementoDoCruzamento || presc.atoLiturgico,
      herbs: presc.maioral === 'positive' ? presc.ervasMornasFirmeza : presc.ervasQuentesCorte,
      bathsAndSmokes: `${presc.modoPreparoBanho} | Defumação: ${presc.defumacao}`,
      liturgicalAction: presc.atoLiturgico,
      dayOfWeek: presc.diaDaSemana,
      lunarPhase: presc.faseDaLua,
      animalSacrifice: presc.tipoDeSacrificioAnimal,
      concreteElements: presc.exemploDeElementos,
    };

    return entry;
  });
}

export const TataConsultationStudio: React.FC<TataConsultationStudioProps> = ({
  onOpenAdminModal,
}) => {
  // 1. Dados do Consulente
  const [currentId, setCurrentId] = useState<string>(() => 'cons-' + Date.now());
  const [consultantName, setConsultantName] = useState<string>('');
  const [consultantBirthDate, setConsultantBirthDate] = useState<string>('');
  const [consultantPhone, setConsultantPhone] = useState<string>('');
  const [consultationReason, setConsultationReason] = useState<string>('');
  const [generalNotes, setGeneralNotes] = useState<string>('');
  const [status, setStatus] = useState<TataConsultationRecord['status']>('em_andamento');

  // 2. As 7 Caídas da Consulta
  const [caidas, setCaidas] = useState<TataCaidaEntry[]>(() => createInitialCaidas());
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isBoardThrowing, setIsBoardThrowing] = useState<boolean>(false);
  const [showOpeningPrayer, setShowOpeningPrayer] = useState<boolean>(false);
  const [showMasterCodex, setShowMasterCodex] = useState<boolean>(false);

  // 3. Apoio Sacerdotal / I.A.
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResultText, setAiResultText] = useState<string>('');
  const [isEditingAiText, setIsEditingAiText] = useState<boolean>(false);

  // 4. Prontuário de Consultas Salvas & Pré-visualização de Cópias
  const [savedConsultations, setSavedConsultations] = useState<TataConsultationRecord[]>([]);
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState<boolean>(false);
  const [historySearchQuery, setHistorySearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copyPreviewModal, setCopyPreviewModal] = useState<{
    isOpen: boolean;
    activeTab: 'client' | 'tata';
    clientText: string;
    tataText: string;
  }>({
    isOpen: false,
    activeTab: 'client',
    clientText: '',
    tataText: '',
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const loadAndCleanConsultations = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const cleanedRecords: TataConsultationRecord[] = parsed.map((rec: TataConsultationRecord) => {
            const updatedCaidas = (rec.caidas || []).map((c) => {
              const p = computeUnifiedPrescription(c);
              return {
                ...c,
                prescription: {
                  operationType: (c.maioral === 'positive' ? 'Firmeza de Ngunzo' : 'Ebó de Corte') as
                    | 'Firmeza de Ngunzo'
                    | 'Ebó de Corte',
                  deliveryLocation: p.localDeEntrega,
                  padeBase: p.oferendaPade,
                  crossingTouch: p.complementoDoCruzamento || p.atoLiturgico,
                  herbs: c.maioral === 'positive' ? p.ervasMornasFirmeza : p.ervasQuentesCorte,
                  bathsAndSmokes: `${p.modoPreparoBanho} | Defumação: ${p.defumacao}`,
                  liturgicalAction: p.atoLiturgico,
                  dayOfWeek: p.diaDaSemana,
                  lunarPhase: p.faseDaLua,
                  animalSacrifice: p.tipoDeSacrificioAnimal,
                  concreteElements: p.exemploDeElementos,
                },
              };
            });
            const oldAi = rec.aiAnalysis?.rawText || '';
            const hasLegacyGarbage =
              /cármic|karm|-> Entrega:|Territórios de Força do/i.test(oldAi);
            return {
              ...rec,
              caidas: updatedCaidas,
              aiAnalysis: hasLegacyGarbage ? undefined : rec.aiAnalysis,
            };
          });
          setSavedConsultations(cleanedRecords);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanedRecords));
        }
      }
    } catch (e) {
      console.error('Erro ao ler consultas:', e);
    }
  };

  useEffect(() => {
    loadAndCleanConsultations();
  }, []);

  useEffect(() => {
    window.addEventListener("ka-auna-sync-complete", loadAndCleanConsultations);
    return () => window.removeEventListener("ka-auna-sync-complete", loadAndCleanConsultations);
  }, []);

  // Caída atualmente selecionada (1 a 7)
  const activeCaida = useMemo(() => {
    return caidas.find((c) => c.stepNumber === activeStep) || caidas[0];
  }, [caidas, activeStep]);

  const activeRulingKingdom = oracleKingdoms[activeCaida.openCowries] || oracleKingdoms[1];
  const activeDirectionKingdom = oracleKingdoms[activeCaida.tridentDirection] || oracleKingdoms[1];

  // Atualiza qualquer parâmetro da Caída ativa e recalcula a prescrição na hora
  const updateActiveCaida = (changes: Partial<TataCaidaEntry>) => {
    setCaidas((prev) =>
      prev.map((c) => {
        if (c.stepNumber !== activeStep) return c;
        const updated: TataCaidaEntry = {
          ...c,
          ...changes,
          isMounted: true,
        };

        if (changes.openCowries !== undefined) {
          const kObj = oracleKingdoms[changes.openCowries] || oracleKingdoms[1];
          updated.rulingKingdomKey = kObj.id;
          updated.rulingKingdomName = kObj.name;
        }
        if (changes.tridentDirection !== undefined) {
          const kObj = oracleKingdoms[changes.tridentDirection] || oracleKingdoms[1];
          updated.directionKingdomKey = kObj.id;
          updated.directionKingdomName = kObj.name;
          if (changes.polarity === undefined) {
            updated.polarity = getGeometricPolarity(changes.tridentDirection);
          }
        }

        // Se trocou o reino ou polaridade sem especificar guardião manual, atualiza o guardião regente do novo cruzamento
        if (
          (changes.openCowries !== undefined ||
            changes.tridentDirection !== undefined ||
            changes.polarity !== undefined) &&
          changes.chosenEntity === undefined
        ) {
          updated.chosenEntity = '';
        }

        const presc = computeUnifiedPrescription(updated);
        if (changes.chosenEntity === undefined && !updated.chosenEntity && presc.chosenEntityName) {
          updated.chosenEntity = presc.chosenEntityName;
        }

        updated.prescription = {
          operationType: presc.maioral === 'positive' ? 'Firmeza de Ngunzo' : 'Ebó de Corte',
          deliveryLocation: presc.localDeEntrega,
          padeBase: presc.oferendaPade,
          crossingTouch: presc.complementoDoCruzamento || presc.atoLiturgico,
          herbs: presc.maioral === 'positive' ? presc.ervasMornasFirmeza : presc.ervasQuentesCorte,
          bathsAndSmokes: `${presc.modoPreparoBanho} | Defumação: ${presc.defumacao}`,
          liturgicalAction: presc.atoLiturgico,
          dayOfWeek: presc.diaDaSemana,
          lunarPhase: presc.faseDaLua,
          animalSacrifice: presc.tipoDeSacrificioAnimal,
          concreteElements: presc.exemploDeElementos,
        };

        return updated;
      })
    );
  };

  // Sortear a Caída ativa
  const handleRollActiveCaida = () => {
    setIsBoardThrowing(true);
    setTimeout(() => {
      const cast = generateCast();
      const kRuling = oracleKingdoms[cast.openCowries];
      const kDirection = oracleKingdoms[cast.tridentDirection];
      const entitiesInfo = getEntitiesForCast(cast);
      const chosenGuardian =
        cast.polarity === 'exu'
          ? entitiesInfo.ancestralEntities.exuAncestral?.name || ''
          : entitiesInfo.ancestralEntities.pombagiraAncestral?.name || '';

      updateActiveCaida({
        openCowries: cast.openCowries,
        rulingKingdomKey: kRuling.id,
        rulingKingdomName: kRuling.name,
        tridentDirection: cast.tridentDirection,
        directionKingdomKey: kDirection.id,
        directionKingdomName: kDirection.name,
        maioral: cast.maioral,
        coinFace: isCoinSpiritual(cast.coin) ? 'cara' : 'coroa',
        polarity: cast.polarity,
        chosenEntity: chosenGuardian,
      });
      setIsBoardThrowing(false);
      showToast(`🎲 ${activeCaida.title} sorteada na mesa!`);
    }, 400);
  };

  // Sortear todas as 7 Caídas de uma vez
  const handleRollAll7Caidas = () => {
    setCaidas((prev) =>
      prev.map((c) => {
        const cast = generateCast();
        const kRuling = oracleKingdoms[cast.openCowries];
        const kDirection = oracleKingdoms[cast.tridentDirection];
        const entitiesInfo = getEntitiesForCast(cast);
        const chosenGuardian =
          cast.polarity === 'exu'
            ? entitiesInfo.ancestralEntities.exuAncestral?.name || ''
            : entitiesInfo.ancestralEntities.pombagiraAncestral?.name || '';

        const updatedEntry: TataCaidaEntry = {
          ...c,
          isMounted: true,
          openCowries: cast.openCowries,
          rulingKingdomKey: kRuling.id,
          rulingKingdomName: kRuling.name,
          tridentDirection: cast.tridentDirection,
          directionKingdomKey: kDirection.id,
          directionKingdomName: kDirection.name,
          maioral: cast.maioral,
          coinFace: isCoinSpiritual(cast.coin) ? 'cara' : 'coroa',
          polarity: cast.polarity,
          chosenEntity: chosenGuardian,
        };

        const presc = computeUnifiedPrescription(updatedEntry);
        updatedEntry.prescription = {
          operationType: cast.maioral === 'positive' ? 'Firmeza de Ngunzo' : 'Ebó de Corte',
          deliveryLocation: presc.localDeEntrega,
          padeBase: presc.oferendaPade,
          crossingTouch: presc.complementoDoCruzamento || presc.atoLiturgico,
          herbs: cast.maioral === 'positive' ? presc.ervasMornasFirmeza : presc.ervasQuentesCorte,
          bathsAndSmokes: `${presc.modoPreparoBanho} | Defumação: ${presc.defumacao}`,
          liturgicalAction: presc.atoLiturgico,
          dayOfWeek: presc.diaDaSemana,
          lunarPhase: presc.faseDaLua,
          animalSacrifice: presc.tipoDeSacrificioAnimal,
          concreteElements: presc.exemploDeElementos,
        };

        return updatedEntry;
      })
    );
    showToast('🎲 As 7 Caídas foram sorteadas e atualizadas no Dossiê!');
  };

  // Sincronização com o Tabuleiro Interativo 2D
  const activeCastForBoard = useMemo<CastResult>(() => {
    return {
      fallNumber: activeCaida.stepNumber,
      openCowries: activeCaida.openCowries,
      maioral: activeCaida.maioral,
      coin: activeCaida.coinFace === 'cara' ? 'espiritual' : 'material',
      polarity: activeCaida.polarity,
      tridentDirection: activeCaida.tridentDirection,
    };
  }, [activeCaida]);

  const allCastsForSynthesis = useMemo<CastResult[]>(() => {
    return caidas.map((c) => ({
      fallNumber: c.stepNumber,
      openCowries: c.openCowries,
      maioral: c.maioral,
      coin: c.coinFace === 'cara' ? 'espiritual' : 'material',
      polarity: c.polarity,
      tridentDirection: c.tridentDirection,
    }));
  }, [caidas]);

  const handleBoardCastUpdate = (newCast: CastResult) => {
    const kRuling = oracleKingdoms[newCast.openCowries] || oracleKingdoms[1];
    const kDirection = oracleKingdoms[newCast.tridentDirection] || oracleKingdoms[1];
    const entitiesInfo = getEntitiesForCast(newCast);
    const autoGuardian =
      newCast.polarity === 'exu'
        ? entitiesInfo.ancestralEntities.exuAncestral?.name || ''
        : entitiesInfo.ancestralEntities.pombagiraAncestral?.name || '';

    updateActiveCaida({
      openCowries: newCast.openCowries,
      rulingKingdomKey: kRuling.id,
      rulingKingdomName: kRuling.name,
      tridentDirection: newCast.tridentDirection,
      directionKingdomKey: kDirection.id,
      directionKingdomName: kDirection.name,
      maioral: newCast.maioral,
      coinFace: isCoinSpiritual(newCast.coin) ? 'cara' : 'coroa',
      polarity: newCast.polarity,
      chosenEntity: autoGuardian,
    });
  };

  const handleSelectGuardianForStep = (stepNum: number, entityName: string, _entity?: AncestralEntity) => {
    setCaidas((prev) =>
      prev.map((c) => {
        if (c.stepNumber !== stepNum) return c;
        const nextEntry: TataCaidaEntry = {
          ...c,
          isMounted: true,
          chosenEntity: entityName,
        };
        const presc = computeUnifiedPrescription(nextEntry);
        nextEntry.prescription = {
          operationType: presc.maioral === 'positive' ? 'Firmeza de Ngunzo' : 'Ebó de Corte',
          deliveryLocation: presc.localDeEntrega,
          padeBase: presc.oferendaPade,
          crossingTouch: presc.complementoDoCruzamento || presc.atoLiturgico,
          herbs: presc.maioral === 'positive' ? presc.ervasMornasFirmeza : presc.ervasQuentesCorte,
          bathsAndSmokes: `${presc.modoPreparoBanho} | Defumação: ${presc.defumacao}`,
          liturgicalAction: presc.atoLiturgico,
          dayOfWeek: presc.diaDaSemana,
          lunarPhase: presc.faseDaLua,
          animalSacrifice: presc.tipoDeSacrificioAnimal,
          concreteElements: presc.exemploDeElementos,
        };
        return nextEntry;
      })
    );
    showToast(`✦ Guardião "${entityName}" fixado na ${stepNum}ª Caída!`);
  };

  // ============================================================================
  // DOSSIÊ SACERDOTAL UNIFICADO (100% CONDIZENTE COM AS 7 CAÍDAS DA MESA)
  // ============================================================================
  const liveDossier = useMemo(() => {
    const posCount = caidas.filter((c) => c.maioral === 'positive').length;
    const negCount = caidas.filter((c) => c.maioral === 'negative').length;
    const all7Prescriptions = caidas.map((c) => computeUnifiedPrescription(c));

    const ervasCorteSet = new Set<string>();
    const ervasFirmezaSet = new Set<string>();
    all7Prescriptions.forEach((p) => {
      if (p.maioral === 'negative') {
        p.ervasQuentesCorte.forEach((h) => ervasCorteSet.add(h));
      } else {
        p.ervasMornasFirmeza.forEach((h) => ervasFirmezaSet.add(h));
      }
    });

    // Síntese cruzada das 7 Caídas (quando completas) para o dossiê
    const castsForSynth: CastResult[] = caidas.map((c) => ({
      fallNumber: c.stepNumber,
      openCowries: c.openCowries,
      maioral: c.maioral,
      coin: c.coinFace === 'cara' ? 'espiritual' : 'material',
      polarity: c.polarity,
      tridentDirection: c.tridentDirection,
    }));
    const synthesis =
      caidas.length === 7
        ? generateCrossedTableSynthesis(castsForSynth, {})
        : null;

    return {
      posCount,
      negCount,
      vereditoMaioral:
        posCount > negCount
          ? `Mesa de Sustentação, Firmeza e Abertura (${posCount} Positivas vs ${negCount} Negativas)`
          : `Mesa sob Alerta de Demanda e Necessidade de Corte (${negCount} Negativas vs ${posCount} Positivas)`,
      orientacaoMaioral:
        posCount > negCount
          ? 'Predomínio de portas abertas: alimentar o Ngunzo nas caídas positivas e executar correção pontual onde houver Maioral negativo.'
          : 'Predomínio de portas fechadas: executar primeiramente sacudimento, banhos quentes de descarrego e macumba de corte antes de qualquer firmeza de atração.',
      ervasCorte: Array.from(ervasCorteSet),
      ervasFirmeza: Array.from(ervasFirmezaSet),
      all7Prescriptions,
      synthesis,
    };
  }, [caidas]);

  // Salvar Consulta Inteira no Prontuário
  const handleSaveConsultation = () => {
    const finalConsultantName =
      consultantName.trim() ||
      `Consulente (${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      })})`;

    if (!consultantName.trim()) {
      setConsultantName(finalConsultantName);
    }

    const synchronizedCaidas = caidas.map((c) => {
      const p = computeUnifiedPrescription(c);
      return {
        ...c,
        isMounted: true,
        chosenEntity: c.chosenEntity || p.chosenEntityName || '',
        prescription: {
          operationType: (c.maioral === 'positive' ? 'Firmeza de Ngunzo' : 'Ebó de Corte') as
            | 'Firmeza de Ngunzo'
            | 'Ebó de Corte',
          deliveryLocation: p.localDeEntrega,
          padeBase: p.oferendaPade,
          crossingTouch: p.complementoDoCruzamento || p.atoLiturgico,
          herbs: c.maioral === 'positive' ? p.ervasMornasFirmeza : p.ervasQuentesCorte,
          bathsAndSmokes: `${p.modoPreparoBanho} | Defumação: ${p.defumacao}`,
          liturgicalAction: p.atoLiturgico,
          dayOfWeek: p.diaDaSemana,
          lunarPhase: p.faseDaLua,
          animalSacrifice: p.tipoDeSacrificioAnimal,
          concreteElements: p.exemploDeElementos,
        },
      };
    });

    setCaidas(synchronizedCaidas);

    const record: TataConsultationRecord = {
      id: currentId,
      timestamp: new Date().toISOString(),
      consultantName: finalConsultantName,
      consultantBirthDate: consultantBirthDate.trim(),
      consultantPhone: consultantPhone.trim(),
      consultationReason: consultationReason.trim() || 'Consulta Ritual das 7 Portas',
      generalNotes: generalNotes.trim(),
      status,
      caidas: synchronizedCaidas,
      aiAnalysis: aiResultText
        ? {
            rawText: aiResultText,
            generatedAt: new Date().toISOString(),
            modelUsed: 'apoio-sacerdotal-tata',
          }
        : undefined,
    };

    const updatedList = [record, ...savedConsultations.filter((c) => c.id !== currentId)];
    setSavedConsultations(updatedList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
      // Backup imediato para a nuvem
      fetch("/api/sync/bulk-save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [STORAGE_KEY]: updatedList })
      }).catch(console.error);
      showToast(`✅ Consulta de "${finalConsultantName}" salva e sincronizada na nuvem!`);
    } catch (e) {
      console.error('Erro ao salvar no banco local:', e);
      showToast('❌ Erro ao salvar consulta.');
    }
  };

  // Carregar consulta salva
  const handleLoadConsultation = (rec: TataConsultationRecord) => {
    setCurrentId(rec.id || 'cons-' + Date.now());
    setConsultantName(rec.consultantName || '');
    setConsultantBirthDate(rec.consultantBirthDate || '');
    setConsultantPhone(rec.consultantPhone || '');
    setConsultationReason(rec.consultationReason || '');
    setGeneralNotes(rec.generalNotes || '');
    setStatus(rec.status || 'em_andamento');
    setCaidas(rec.caidas || createInitialCaidas());
    setAiResultText(rec.aiAnalysis?.rawText || '');
    setIsHistoryDrawerOpen(false);
    setActiveStep(1);
    showToast(`Consulta de "${rec.consultantName}" carregada na mesa!`);
  };

  // Excluir consulta
  const handleDeleteConsultation = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = savedConsultations.filter((c) => c.id !== id);
    setSavedConsultations(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      // Sincroniza exclusão na nuvem
      fetch("/api/sync/bulk-save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [STORAGE_KEY]: updated })
      }).catch(console.error);
    } catch (err) {}
    showToast('Consulta excluída e sincronizada com a nuvem.');
  };

  // Limpar Mesa / Nova Consulta
  const handleNewConsultation = () => {
    setCurrentId('cons-' + Date.now());
    setConsultantName('');
    setConsultantBirthDate('');
    setConsultantPhone('');
    setConsultationReason('');
    setGeneralNotes('');
    setStatus('em_andamento');
    setCaidas(createInitialCaidas());
    setAiResultText('');
    setAiError(null);
    setActiveStep(1);
    showToast('Mesa limpa para nova consulta.');
  };

  // ============================================================================
  // GERADORES DE TEXTO ORGANIZADOS (SEM "SALADA DE FRUTA" E SEM FALTAR NADA):
  // 1) CÓPIA PARA O CLIENTE (WhatsApp limpo, solene, legível e completo)
  // 2) CÓPIA PARA O TATA (Prontuário técnico completo de chão, selos, cortes e notas)
  // ============================================================================
  const buildOrganizedReports = (targetRecord?: TataConsultationRecord) => {
    const targetName = (targetRecord ? targetRecord.consultantName : consultantName) || 'Consulente';
    const targetBirth = targetRecord ? targetRecord.consultantBirthDate : consultantBirthDate;
    const targetPhone = targetRecord ? targetRecord.consultantPhone : consultantPhone;
    const targetReason =
      (targetRecord ? targetRecord.consultationReason : consultationReason) ||
      'Consulta Ritual das 7 Portas';
    const targetNotes = targetRecord ? targetRecord.generalNotes : generalNotes;
    const targetDate = targetRecord
      ? new Date(targetRecord.timestamp).toLocaleDateString('pt-BR')
      : new Date().toLocaleDateString('pt-BR');
    const targetCaidas = targetRecord ? targetRecord.caidas : caidas;
    const targetAiText = targetRecord ? targetRecord.aiAnalysis?.rawText || '' : aiResultText;

    const targetPrescriptions = targetCaidas.map((c) => computeUnifiedPrescription(c));
    const posCount = targetCaidas.filter((c) => c.maioral === 'positive').length;
    const negCount = targetCaidas.filter((c) => c.maioral === 'negative').length;

    const vereditoMaioral =
      posCount > negCount
        ? `Mesa de Sustentação, Firmeza e Abertura (${posCount} Portas Positivas [+] vs ${negCount} em Alerta/Corte [−])`
        : `Mesa sob Alerta de Demanda e Necessidade de Corte (${negCount} Portas em Alerta/Corte [−] vs ${posCount} Positivas [+])`;

    const orientacaoMaioral =
      posCount > negCount
        ? 'Predomínio de caminhos abertos: alimentar o Ngunzo nas portas positivas e realizar limpeza/corte pontual onde o Maioral apontou alerta.'
        : 'Predomínio de bloqueios ou demandas ativas: executar primeiramente os banhos de descarrego e os trabalhos de corte ([−]) antes de firmar pedidos de atração.';

    // Identificação completa dos Guardiões de Raiz (7ª Caída) antes da Síntese Cruzada
    const c7 = targetCaidas.find((c) => c.stepNumber === 7) || targetCaidas[6];
    const c7Info = c7
      ? getEntitiesForCast({
          fallNumber: 7,
          openCowries: c7.openCowries,
          maioral: c7.maioral,
          coin: c7.coinFace === 'cara' ? 'espiritual' : 'material',
          polarity: c7.polarity,
          tridentDirection: c7.tridentDirection,
        })
      : null;
    const exuRaiz =
      c7?.customAncestralExu?.trim() ||
      c7Info?.ancestralEntities.exuAncestral?.name ||
      'Exu de Raiz';
    const pombagiraRaiz =
      c7?.customAncestralPombagira?.trim() ||
      c7Info?.ancestralEntities.pombagiraAncestral?.name ||
      'Pombagira de Raiz';

    const exuRaizObj =
      ancestralEntities.find((e) => e.name.toLowerCase() === exuRaiz.toLowerCase()) ||
      c7Info?.ancestralEntities.exuAncestral ||
      null;
    const pombagiraRaizObj =
      ancestralEntities.find((e) => e.name.toLowerCase() === pombagiraRaiz.toLowerCase()) ||
      c7Info?.ancestralEntities.pombagiraAncestral ||
      null;

    const castsForSynth: CastResult[] = targetCaidas.map((c) => ({
      fallNumber: c.stepNumber,
      openCowries: c.openCowries,
      maioral: c.maioral,
      coin: c.coinFace === 'cara' ? 'espiritual' : 'material',
      polarity: c.polarity,
      tridentDirection: c.tridentDirection,
    }));
    const synthesis = generateCrossedTableSynthesis(castsForSynth, {
      exuAncestral: exuRaiz,
      pombagiraAncestral: pombagiraRaiz,
    });

    const ervasCorteSet = new Set<string>();
    const ervasFirmezaSet = new Set<string>();
    targetPrescriptions.forEach((p) => {
      if (p.maioral === 'negative') {
        p.ervasQuentesCorte.forEach((h) => ervasCorteSet.add(h));
      } else {
        p.ervasMornasFirmeza.forEach((h) => ervasFirmezaSet.add(h));
      }
    });
    const ervasCorteList = Array.from(ervasCorteSet);
    const ervasFirmezaList = Array.from(ervasFirmezaSet);

    const portasDeCorte = targetPrescriptions.filter((p) => p.maioral === 'negative');
    const portasAbertas = targetPrescriptions.filter((p) => p.maioral === 'positive');

    // ------------------------------------------------------------------------
    // 1. MONTAGEM DO RELATÓRIO DO CLIENTE (PROFUNDO, SÉRIO, COERENTE E FIEL AOS 7 REINOS)
    // ------------------------------------------------------------------------
    const c7OriginKey = normalizeKingdomKey(c7?.rulingKingdomKey || 'encruzilhada');
    const c7TargetKey = normalizeKingdomKey(c7?.directionKingdomKey || c7OriginKey);
    const c7OriginCatalog = catalogKingdoms.find((k) => k.id === c7OriginKey);
    const c7TargetCatalog = catalogKingdoms.find((k) => k.id === c7TargetKey);
    const c7Comb = getKingdomCombinationByKeys(c7OriginKey, c7TargetKey);

    const clientLines: string[] = [
      `🔱 *LEITURA ORACULAR COMPLETA DAS 7 CAÍDAS — QUIMBANDA YPYKUÉRA (FAMÍLIA KA'AUNA)* 🔱`,
      `🏛️ *Gabinete Sacerdotal • Tata Quimbanda Andyrá*`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `👤 *Consulente:* ${targetName}`,
      ...(targetBirth ? [`🎂 *Data de Nascimento:* ${targetBirth}`] : []),
      `📅 *Data da Consulta:* ${targetDate}`,
      `🎯 *Motivo / Propósito da Consulta:* ${targetReason}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      ``,
      `⚖️ *VISÃO GERAL E CRUZAMENTO DAS PORTAS DO SEU JOGO*`,
      `• *Resultado Geral das 7 Caídas:* ${posCount} Caída(s) com Caminho Aberto [+] • ${negCount} Caída(s) em Alerta / Bloqueio [−]`,
      `• *Seus Guardiões Ancestrais de Raiz (7ª Caída):* 🎩 *${exuRaiz}* & 🌹 *${pombagiraRaiz}*`,
      `• *Diagnóstico Geral da Mesa:* ${vereditoMaioral}`,
      ...(synthesis
        ? [
            `• *Síntese do Momento:* ${synthesis.overallVerdictSummary.replace(/macumba de corte/gi, 'intervenção espiritual de corte')}`,
            ``,
            `*Como as áreas da sua vida estão se influenciando mutuamente nesta consulta:*`,
            `• *1. Sua Cabeça × Demandas Externas (1ª e 5ª Caídas):* ${synthesis.headVsDemandDiagnosis.analysis.replace(/com a macumba da 5ª Caída/gi, 'com o trabalho espiritual de corte na 5ª Caída').replace(/fazer primeiro a macumba de corte da 5ª Caída/gi, 'realizar primeiro o trabalho espiritual de corte da 5ª Caída')}`,
            `• *2. Vida Amorosa × Vida Financeira (2ª e 3ª Caídas):* ${synthesis.loveAndGoldDiagnosis.analysis}`,
            `• *3. Saúde do Corpo × Energia Espiritual (4ª e 5ª Caídas):* ${synthesis.bodyAndHealthDiagnosis.analysis.replace(/O trabalho de troca vital na 4ª Caída/gi, 'O cuidado espiritual na 4ª Caída')}`,
            `• *4. Sua Ancestralidade × Sua Mente e Destino (7ª, 1ª e 6ª Caídas):* ${synthesis.ancestralCrownEcho.analysis}`,
          ]
        : []),
      ``,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `🎲 *EXAME PROFUNDO DO SEU JOGO — CAÍDA POR CAÍDA (1ª A 7ª CAÍDA)*`,
    ];

    const caidaCustomHeaders: Record<number, { title: string; subtitle: string }> = {
      1: {
        title: `1ª CAÍDA — SUA ENERGIA, PERSONALIDADE, MENTE E CONSELHOS ATUAIS`,
        subtitle: `Revela sua estrutura psíquica, como está sua cabeça e sua postura hoje, o que age sobre seus pensamentos e os conselhos do Oráculo.`,
      },
      2: {
        title: `2ª CAÍDA — VIDA AMOROSA, SENTIMENTAL E RELACIONAMENTOS`,
        subtitle: `Tudo o que o Oráculo vê, explica, adverte e prevê sobre seus sentimentos, vínculos afetivos, magnetismo e os bastidores do amor.`,
      },
      3: {
        title: `3ª CAÍDA — VIDA MATERIAL, TRABALHO, DINHEIRO E NEGÓCIOS`,
        subtitle: `Examina o seu fluxo financeiro, profissão, oportunidades materiais, causas de travamento ou expansão e como prosperar com firmeza.`,
      },
      4: {
        title: `4ª CAÍDA — SAÚDE E ESPIRITUALIDADE (CORPO FÍSICO E CORPO ESPIRITUAL)`,
        subtitle: `Analisa sua vitalidade física, sistema nervoso, sono, mediunidade, proteção espiritual e o que está pesando sobre o seu corpo.`,
      },
      5: {
        title: `5ª CAÍDA — VITÓRIAS, CAMINHOS ABERTOS, DEMANDAS E INIMIGOS`,
        subtitle: `Revela se o caminho está livre para vencer ou se há demanda espiritual, feitiço, inveja, traição e inimigos ocultos ou declarados.`,
      },
      6: {
        title: `6ª CAÍDA — O SEU DESTINO E OS SEUS CAMINHOS FUTUROS`,
        subtitle: `Aponta para onde sua vida está caminhando, o que se aproxima nos próximos ciclos e qual decisão definirá seu futuro.`,
      },
      7: {
        title: `7ª CAÍDA — SUA ANCESTRALIDADE A FUNDO & O CASAL DE ENTIDADES DA SUA RAIZ`,
        subtitle: `Desvenda a história profunda do seu sangue familiar e apresenta quem são o Exu e a Pombagira que governam a raiz da sua coroa.`,
      },
    };

    targetPrescriptions.forEach((p) => {
      const entry = targetCaidas.find((c) => c.stepNumber === p.caidaNumero);
      const exam = entry
        ? generateCompleteCaidaExamination(
            {
              fallNumber: entry.stepNumber,
              openCowries: entry.openCowries,
              maioral: entry.maioral,
              coin: entry.coinFace === 'cara' ? 'espiritual' : 'material',
              polarity: entry.polarity,
              tridentDirection: entry.tridentDirection,
            },
            entry.chosenEntity,
            entry.customQuestion
          )
        : null;

      const originKey = normalizeKingdomKey(entry?.rulingKingdomKey || p.reinoKey);
      const targetKey = normalizeKingdomKey(entry?.directionKingdomKey || p.directionKingdomKey || p.reinoKey);
      const originCatalog = catalogKingdoms.find((k) => k.id === originKey);
      const targetCatalog = catalogKingdoms.find((k) => k.id === targetKey);
      const kingdomCaida = originCatalog?.oracleCaidas7?.find((c) => c.caidaNumber === p.caidaNumero);
      const targetKingdomCaida = targetCatalog?.oracleCaidas7?.find((c) => c.caidaNumber === p.caidaNumero);
      const comb = getKingdomCombinationByKeys(originKey, targetKey);

      const isPos = p.maioral === 'positive';
      const isCara = p.coinFace === 'cara';
      const guardiaoNome = p.chosenEntityName || entry?.chosenEntity || 'Legião do Reino';
      const guardiaoObj =
        ancestralEntities.find((e) => e.name.toLowerCase() === guardiaoNome.toLowerCase()) || null;

      // Localiza o Povo / Falange correspondente dentro dos 7 Reinos (peoples49)
      const matchedPovo =
        originCatalog?.peoples49?.find(
          (pv) =>
            pv.rulers?.toLowerCase().includes(guardiaoNome.toLowerCase()) ||
            (guardiaoObj?.meaning && pv.name.toLowerCase().includes(guardiaoObj.meaning.toLowerCase()))
        ) ||
        targetCatalog?.peoples49?.find((pv) =>
          pv.rulers?.toLowerCase().includes(guardiaoNome.toLowerCase())
        ) ||
        originCatalog?.peoples49?.[0] ||
        null;

      const headerInfo = caidaCustomHeaders[p.caidaNumero] || {
        title: `${p.caidaNumero}ª CAÍDA — ${p.caidaTitulo.toUpperCase()}`,
        subtitle: entry?.theme || '',
      };

      const getItemVal = (caidaObj: typeof kingdomCaida, keyMatch: string) =>
        caidaObj?.items?.find((it) => it.key.toLowerCase().includes(keyMatch.toLowerCase()))?.value || '';

      const nucleoVal = getItemVal(kingdomCaida, 'Núcleo');
      const arquetipoVal = getItemVal(kingdomCaida, 'Arquétipo');
      const posVal =
        getItemVal(kingdomCaida, 'Positivo') ||
        getItemVal(kingdomCaida, 'Maioral +') ||
        getItemVal(kingdomCaida, 'Vitória');
      const negVal =
        getItemVal(kingdomCaida, 'Negativo') ||
        getItemVal(kingdomCaida, 'Maioral −') ||
        getItemVal(kingdomCaida, 'Derrota');
      const caraVal = getItemVal(kingdomCaida, 'Cara');
      const coroaVal = getItemVal(kingdomCaida, 'Coroa');
      const conselhoVal = getItemVal(kingdomCaida, 'Conselho');
      const previsaoVal =
        getItemVal(kingdomCaida, 'Previsão') ||
        getItemVal(kingdomCaida, 'Tendência') ||
        getItemVal(kingdomCaida, 'O que pode mudar');
      const inimigoVal = getItemVal(kingdomCaida, 'Inimigo');
      const comoVencerVal = getItemVal(kingdomCaida, 'Como vencer');
      const pactoRaizVal = getItemVal(kingdomCaida, 'Pacto de Raiz');

      // Leitura complementar do 2º Reino (para onde o Tridente aponta) na mesma Caída
      const targetActiveVal = isPos
        ? getItemVal(targetKingdomCaida, 'Positivo') ||
          getItemVal(targetKingdomCaida, 'Maioral +') ||
          getItemVal(targetKingdomCaida, 'Vitória')
        : getItemVal(targetKingdomCaida, 'Negativo') ||
          getItemVal(targetKingdomCaida, 'Maioral −') ||
          getItemVal(targetKingdomCaida, 'Derrota');
      const targetConselhoVal =
        getItemVal(targetKingdomCaida, 'Conselho') ||
        getItemVal(targetKingdomCaida, 'Como vencer') ||
        getItemVal(targetKingdomCaida, 'O que pode mudar');

      const crossingSectorDetail =
        p.caidaNumero === 1
          ? comb?.personalityImpact || comb?.spiritual || ''
          : p.caidaNumero === 2
          ? comb?.love || ''
          : p.caidaNumero === 3
          ? comb?.financial || ''
          : p.caidaNumero === 7
          ? comb?.ancestralImpact || comb?.spiritual || ''
          : comb?.spiritual || '';

      clientLines.push(
        `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `🔥 *${headerInfo.title}*`,
        `_${headerInfo.subtitle}_`,
        ...(entry?.customQuestion ? [`❓ *Pergunta Específica Feita nesta Caída:* "${entry.customQuestion}"`] : []),
        ``,
        `📍 *1. O Que Respondeu na Mesa e o Fundamento dos 7 Reinos:*`,
        `• *Queda dos Búzios (Reino de Origem):* *${p.reinoNome}* (${originCatalog?.cowrieSignificance || `${entry?.openCowries || 1} Búzios Abertos`})`,
        `• *Direção do Tridente (Para onde a energia caminha):* *${p.directionKingdomName || p.reinoNome}* (${targetCatalog ? `Princípio: ${targetCatalog.principle} — ${targetCatalog.movement}` : ''})`,
        ...(originCatalog
          ? [
              `• *A Pergunta Central que o ${originCatalog.name} faz nesta área:* _"${originCatalog.essentialQuestion}"_`,
              `• *Fundamento deste Reino na sua leitura:* ${originCatalog.fundamento}`,
              ...(originCatalog.keyPhrase ? [`• *Frase-Chave do ${originCatalog.name}:* _"${originCatalog.keyPhrase}"_`] : []),
            ]
          : []),
        `• *Sentença do Búzio Negro (Maioral):* *${isPos ? 'CAMINHO ABERTO / POSITIVO [+]' : 'EM ALERTA / BLOQUEIO [−]'}*`,
        `• *Raiz na Moeda (${isCara ? 'CARA — Campo Espiritual (Ku-Mpemba)' : 'COROA — Campo Material (Ku-Nseke)'}):* ${(isCara ? caraVal : coroaVal) || exam?.vereditoDireto || ''}`
      );

      // Bloco da Entidade / Guardião e Povo que respondeu na Caída (para as Caídas 1 a 6; a 7ª tem a seção completa do Casal de Raiz)
      const guardianSubBlock: string[] = [
        ``,
        `🔱 *3. O Guardião e a Legião que Respondeu nesta Caída:*`,
        `• *Entidade na Frente desta Porta:* *${guardiaoNome}* ${guardiaoObj ? `— _${guardiaoObj.meaning}_` : ''}`,
        ...(matchedPovo
          ? [`• *Falange / Povo nos 7 Reinos (${matchedPovo.name}):* ${matchedPovo.description}`]
          : []),
        ...(guardiaoObj?.description
          ? [`• *Como ${guardiaoNome} atua e trabalha:* ${guardiaoObj.description}`]
          : []),
        ...(guardiaoObj?.personalityArchetype && p.caidaNumero !== 7
          ? [`• *Influência e Postura que ${guardiaoNome} exige aqui:* ${guardiaoObj.personalityArchetype}`]
          : []),
        ...(guardiaoObj?.oracleVoice || p.entityCaidaReading
          ? [`• 🗣️ *Palavra Direta de ${guardiaoNome} na Mesa:* _"${guardiaoObj?.oracleVoice || p.entityCaidaReading}"_`]
          : []),
      ];

      // CONTEÚDO ESPECÍFICO DE CADA UMA DAS 7 CAÍDAS (PROFUNDO, COMPLETO E SEM REPETIÇÕES)
      if (p.caidaNumero === 1) {
        clientLines.push(
          ``,
          `🧠 *2. Leitura Profunda da Sua Energia, Personalidade e Cabeça Hoje:*`,
          ...(nucleoVal ? [`• *Estrutura da Sua Personalidade (${p.reinoNome}):* ${nucleoVal}`] : []),
          ...(arquetipoVal ? [`• *Seu Arquétipo de Conduta:* ${arquetipoVal}`] : []),
          `• *Como sua energia mental está vibrando agora (${isPos ? 'Em Força e Lucidez [+]' : 'Em Tensão e Sobrecarga [−]'}):* ${isPos ? posVal : negVal}`,
          `• *${isPos ? 'Ponto de Sombra que você deve vigiar para não perder essa força' : 'Potencial de Força que você precisa resgatar na sua cabeça'}:* ${isPos ? negVal : posVal}`,
          `• *A Origem do que você está sentindo (${isCara ? 'Moeda em Cara — Raiz Espiritual e Intuitiva' : 'Moeda em Coroa — Raiz Prática e Comportamental'}):* ${isCara ? caraVal : coroaVal}`,
          ...(isCara && coroaVal
            ? [`• *Reflexo no seu comportamento prático (Coroa):* ${coroaVal}`]
            : !isCara && caraVal
            ? [`• *Reflexo na sua sensibilidade espiritual (Cara):* ${caraVal}`]
            : []),
          ...(comb
            ? [
                `• *Cruzamento dos Reinos na Sua Cabeça (${comb.title} — ${comb.formula}):* ${comb.summary} ${isPos ? comb.positive : comb.tension} ${crossingSectorDetail}`,
              ]
            : []),
          ...(originKey !== targetKey && targetActiveVal
            ? [
                `• *Para onde sua mente está caminhando no ${p.directionKingdomName}:* ${targetActiveVal}`,
              ]
            : []),
          ...guardianSubBlock,
          ``,
          `🧭 *4. Conselhos e Direcionamento do Oráculo para Sua Cabeça:*`,
          ...(conselhoVal ? [`• *Conselho Central do ${p.reinoNome}:* ${conselhoVal}`] : []),
          ...(originKey !== targetKey && targetConselhoVal
            ? [`• *Diretriz de Travessia no ${p.directionKingdomName}:* ${targetConselhoVal}`]
            : []),
          ...(previsaoVal ? [`• *Tendência Imediata para seus próximos passos:* ${previsaoVal}`] : []),
          ...(originCatalog
            ? [
                `• *O que fortalece sua vitória pessoal:* ${originCatalog.whenFavorable.join(' • ')}.`,
                `• *Armadilhas e erros que você deve cortar:* ${originCatalog.whenTension.join(' • ')}.`,
              ]
            : [])
        );
      } else if (p.caidaNumero === 2) {
        clientLines.push(
          ``,
          `❤️ *2. Tudo o que o Oráculo Vê, Explica e Adverte sobre Sua Vida Amorosa:*`,
          ...(originCatalog?.domains.love
            ? [`• *A Lei do ${p.reinoNome} nos Seus Afetos:* ${originCatalog.domains.love}`]
            : []),
          `• *Diagnóstico Real da Sua Vida Sentimental (${isPos ? 'Caminho Aberto [+]' : 'Em Alerta / Bloqueio [−]'}):* ${isPos ? posVal : negVal}`,
          `• *${isPos ? 'Armadilha Afetiva que você deve evitar para manter essa abertura' : 'O que precisa acontecer para virar a chave e abrir o amor'}:* ${isPos ? negVal : posVal}`,
          `• *O que age nos bastidores do coração (${isCara ? 'Moeda em Cara — Influência Espiritual / Oculta' : 'Moeda em Coroa — Situação Concreta / Comportamental'}):* ${isCara ? caraVal : coroaVal}`,
          ...(isCara && coroaVal
            ? [`• *Reflexo na convivência e atitudes práticas:* ${coroaVal}`]
            : !isCara && caraVal
            ? [`• *Reflexo espiritual e energético no vínculo:* ${caraVal}`]
            : []),
          ...(comb
            ? [
                `• *Cruzamento Amoroso (${comb.title} — ${comb.formula}):* ${comb.love || comb.summary} (${isPos ? comb.positive : comb.tension})`,
              ]
            : []),
          ...(originKey !== targetKey && targetActiveVal
            ? [
                `• *Desfecho apontado pelo Tridente no ${p.directionKingdomName}:* ${targetActiveVal}`,
              ]
            : []),
          ...guardianSubBlock,
          ``,
          `🧭 *4. Previsão, Advertências e Conselhos para o Seu Coração:*`,
          ...(previsaoVal ? [`• *O que o Oráculo Prevê no Amor:* ${previsaoVal}`] : []),
          ...(conselhoVal ? [`• *Conselho Amoroso do ${p.reinoNome}:* ${conselhoVal}`] : []),
          ...(originKey !== targetKey && targetConselhoVal
            ? [`• *Conselho do ${p.directionKingdomName} para a Relação:* ${targetConselhoVal}`]
            : []),
          ...(originCatalog
            ? [
                `• *Posturas que favorecem sua vida afetiva:* ${originCatalog.whenFavorable.slice(0, 4).join(' • ')}.`,
                `• *Erros que destroem o encanto nesta porta:* ${originCatalog.whenTension.slice(0, 4).join(' • ')}.`,
              ]
            : [])
        );
      } else if (p.caidaNumero === 3) {
        clientLines.push(
          ``,
          `💰 *2. Diagnóstico Completo da Sua Vida Material, Trabalho, Dinheiro e Negócios:*`,
          ...(originCatalog?.domains.financial
            ? [`• *Como o ${p.reinoNome} rege seu Dinheiro e Trabalho:* ${originCatalog.domains.financial}`]
            : []),
          `• *Situação Atual das Suas Finanças (${isPos ? 'Caminho Aberto [+]' : 'Em Alerta / Travamento [−]'}):* ${isPos ? posVal : negVal}`,
          `• *${isPos ? 'Risco Financeiro que você deve vigiar' : 'Potencial de Ganho que será liberado após o destravamento'}:* ${isPos ? negVal : posVal}`,
          `• *A Causa Real desse Cenário Financeiro (${isCara ? 'Moeda em Cara — Causa Espiritual / Olho-Gordo / Guarda' : 'Moeda em Coroa — Causa Material / Gestão / Estratégia'}):* ${isCara ? caraVal : coroaVal}`,
          ...(isCara && coroaVal
            ? [`• *Exigência prática nos negócios e contratos:* ${coroaVal}`]
            : !isCara && caraVal
            ? [`• *Influência espiritual sobre sua porta financeira:* ${caraVal}`]
            : []),
          ...(comb
            ? [
                `• *Cruzamento Material (${comb.title} — ${comb.formula}):* ${comb.financial || comb.summary} (${isPos ? comb.positive : comb.tension})`,
              ]
            : []),
          ...(originKey !== targetKey && targetActiveVal
            ? [
                `• *Para onde corre o seu dinheiro no ${p.directionKingdomName}:* ${targetActiveVal}`,
              ]
            : []),
          ...guardianSubBlock,
          ``,
          `🧭 *4. Previsão e Estratégia Prática para Prosperar:*`,
          ...(previsaoVal ? [`• *Previsão Material e Profissional:* ${previsaoVal}`] : []),
          ...(conselhoVal ? [`• *Conselho Financeiro do ${p.reinoNome}:* ${conselhoVal}`] : []),
          ...(originKey !== targetKey && targetConselhoVal
            ? [`• *Conselho Comercial do ${p.directionKingdomName}:* ${targetConselhoVal}`]
            : []),
          ...(originCatalog
            ? [
                `• *Chaves de prosperidade neste Reino:* ${originCatalog.whenFavorable.slice(0, 4).join(' • ')}.`,
                `• *Armadilhas que causam perda de dinheiro aqui:* ${originCatalog.whenTension.slice(0, 4).join(' • ')}.`,
              ]
            : [])
        );
      } else if (p.caidaNumero === 4) {
        clientLines.push(
          ``,
          `🛡️ *2. Exame da Sua Saúde Física e da Sua Espiritualidade (Corpo Físico e Corpo Espiritual):*`,
          `• *Estado Atual da Sua Vitalidade e Escudo Espiritual (${isPos ? 'Firme e Protegido [+]' : 'Em Alerta / Desgaste [−]'}):* ${isPos ? posVal : negVal}`,
          `• *${isPos ? 'Cuidado Preventivo para não abrir brechas no corpo' : 'Restauração Vital esperada após a limpeza e o cuidado'}:* ${isPos ? negVal : posVal}`,
          `• *Análise do Corpo Físico × Corpo Espiritual (${isCara ? 'Moeda em Cara — Origem Espiritual / Energética' : 'Moeda em Coroa — Origem Física / Orgânica e Rotina'}):* ${isCara ? caraVal : coroaVal}`,
          ...(isCara && coroaVal
            ? [`• *Reflexo no corpo biológico e cuidados médicos necessários:* ${coroaVal}`]
            : !isCara && caraVal
            ? [`• *Reflexo no campo espiritual e mediúnico:* ${caraVal}`]
            : []),
          ...(originCatalog?.domains.spiritual
            ? [`• *Fundamento Espiritual do ${p.reinoNome} sobre o seu Corpo:* ${originCatalog.domains.spiritual}`]
            : []),
          ...(comb
            ? [
                `• *Cruzamento na Saúde e Espiritualidade (${comb.title} — ${comb.formula}):* ${comb.spiritual || comb.summary} (${isPos ? comb.positive : comb.tension})`,
              ]
            : []),
          ...(originKey !== targetKey && targetActiveVal
            ? [
                `• *Desdobramento no ${p.directionKingdomName}:* ${targetActiveVal}`,
              ]
            : []),
          ...guardianSubBlock,
          ``,
          `🧭 *4. Conselhos de Preservação da Saúde e Fechamento de Corpo:*`,
          ...(conselhoVal ? [`• *Conselho do ${p.reinoNome} para Seu Corpo e Espírito:* ${conselhoVal}`] : []),
          ...(originKey !== targetKey && targetConselhoVal
            ? [`• *Recomendação Complementar do ${p.directionKingdomName}:* ${targetConselhoVal}`]
            : []),
          ...(originCatalog
            ? [
                `• *O que restaura sua força vital:* ${originCatalog.whenFavorable.slice(0, 3).join(' • ')}.`,
                `• *O que drena sua saúde e energia:* ${originCatalog.whenTension.slice(0, 3).join(' • ')}.`,
              ]
            : [])
        );
      } else if (p.caidaNumero === 5) {
        clientLines.push(
          ``,
          `⚔️ *2. Vitórias, Caminhos Abertos, Demandas e Inimigos (Exame Completo de Guerra e Defesa):*`,
          `• *Seu caminho está aberto ou há demanda ativa?* ${isPos ? `*CAMINHO DE VITÓRIA ABERTO [+]:* ${posVal}` : `*ALERTA DE DEMANDA, BLOQUEIO OU OPOSIÇÃO ATIVA [−]:* ${negVal}`}`,
          `• *${isPos ? 'Ponto onde o inimigo tentaria explorar se você baixar a guarda' : 'Como será a sua Vitória quando esta demanda for cortada'}:* ${isPos ? negVal : posVal}`,
          `• *Origem da disputa ou ataque (${isCara ? 'Moeda em Cara — Demanda Espiritual / Feitiço / Olho-Gordo Enviado' : 'Moeda em Coroa — Inimigo Terreno / Traição / Disputa Concreta'}):* ${isCara ? caraVal : coroaVal}`,
          ...(isCara && coroaVal
            ? [`• *Como essa oposição também se manifesta nas pessoas ao redor:* ${coroaVal}`]
            : !isCara && caraVal
            ? [`• *Reflexo espiritual dessa disputa:* ${caraVal}`]
            : []),
          ...(inimigoVal
            ? [`• *Perfil Exato do Inimigo / Oposição apontado pelo Reino:* ${inimigoVal}`]
            : []),
          ...(comb
            ? [
                `• *Dinâmica de Guerra no Cruzamento (${comb.title} — ${comb.formula}):* ${comb.summary} (${isPos ? comb.positive : comb.tension})`,
              ]
            : []),
          ...(originKey !== targetKey && targetActiveVal
            ? [
                `• *Campo de Batalha no ${p.directionKingdomName}:* ${targetActiveVal}`,
              ]
            : []),
          ...guardianSubBlock,
          ``,
          `🧭 *4. Estratégia de Guerra — Como Vencer e se Defender:*`,
          ...(comoVencerVal ? [`• *Como Vencer no ${p.reinoNome}:* ${comoVencerVal}`] : []),
          ...(originKey !== targetKey && targetConselhoVal
            ? [`• *Estratégia Complementar no ${p.directionKingdomName}:* ${targetConselhoVal}`]
            : []),
          ...(originCatalog
            ? [
                `• *Armas a seu favor:* ${originCatalog.whenFavorable.slice(0, 3).join(' • ')}.`,
                `• *Brechas que você jamais deve dar ao inimigo:* ${originCatalog.whenTension.slice(0, 3).join(' • ')}.`,
              ]
            : [])
        );
      } else if (p.caidaNumero === 6) {
        clientLines.push(
          ``,
          `🧭 *2. O Seu Destino e para Onde Seus Caminhos Estão Conduzindo:*`,
          `• *Horizonte do Seu Futuro Próximo (${isPos ? 'Caminho Aberto [+]' : 'Alerta de Rota [−]'}):* ${isPos ? posVal : negVal}`,
          `• *${isPos ? 'Desvio de Rota que você deve evitar no futuro' : 'O Destino Maior que se abrirá após corrigir esta rota'}:* ${isPos ? negVal : posVal}`,
          `• *O que o Destino cobra de você agora (${isCara ? 'Moeda em Cara — Chamado Espiritual de Destino' : 'Moeda em Coroa — Decisão e Mudança Prática na Vida'}):* ${isCara ? caraVal : coroaVal}`,
          ...(isCara && coroaVal
            ? [`• *Passo concreto que acompanha esse chamado espiritual:* ${coroaVal}`]
            : !isCara && caraVal
            ? [`• *Compromisso espiritual que sustenta essa mudança material:* ${caraVal}`]
            : []),
          ...(comb
            ? [
                `• *Cruzamento de Destino (${comb.title} — ${comb.formula}):* ${comb.summary} (${isPos ? comb.positive : comb.tension})`,
              ]
            : []),
          ...(originKey !== targetKey && targetActiveVal
            ? [
                `• *Para onde o Tridente conduz o seu futuro no ${p.directionKingdomName}:* ${targetActiveVal}`,
              ]
            : []),
          ...guardianSubBlock,
          ``,
          `🗝️ *4. A Chave de Virada do Seu Futuro:*`,
          ...(previsaoVal ? [`• *O que precisa ser feito para selar seu destino (${p.reinoNome}):* ${previsaoVal}`] : []),
          ...(originKey !== targetKey && targetConselhoVal
            ? [`• *Chave de Passagem para o ${p.directionKingdomName}:* ${targetConselhoVal}`]
            : []),
          ...(originCatalog
            ? [
                `• *Sinais de que você está no caminho certo:* ${originCatalog.whenFavorable.slice(0, 4).join(' • ')}.`,
              ]
            : [])
        );
      } else if (p.caidaNumero === 7) {
        const targetPactoVal = getItemVal(targetKingdomCaida, 'Pacto de Raiz');
        clientLines.push(
          ``,
          `👑 *2. Sua Ancestralidade a Fundo e a História do Seu Sangue Familiar:*`,
          ...(posVal
            ? [`• *A Força, o Sangue e os Dons que Você Herdou dos Seus Antepassados (${p.reinoNome}):* ${posVal}`]
            : []),
          ...(negVal
            ? [`• *Dores, Fardos e Ciclos Repetitivos da Árvore Familiar que Você Veio Encerrar:* ${negVal}`]
            : []),
          `• *Como sua Ancestralidade atua hoje (${isCara ? 'Moeda em Cara — Assinatura Espiritual na Coroa' : 'Moeda em Coroa — Memória Prática e Familiar'}):* ${isCara ? caraVal : coroaVal}`,
          ...(isCara && coroaVal
            ? [`• *Histórico concreto na árvore genealógica (Coroa):* ${coroaVal}`]
            : !isCara && caraVal
            ? [`• *Assinatura espiritual dos Guardiões na sua coroa (Cara):* ${caraVal}`]
            : []),
          ...(pactoRaizVal ? [`• *O Pacto de Honra do Seu Sangue no ${p.reinoNome}:* ${pactoRaizVal}`] : []),
          ...(c7Comb
            ? [
                `• *Cruzamento da Sua Raiz Ancestral (${c7Comb.title} — ${c7Comb.formula}):* ${c7Comb.summary} (${isPos ? c7Comb.positive : c7Comb.tension}) ${c7Comb.ancestralImpact || ''}`,
              ]
            : []),
          ...(c7OriginKey !== c7TargetKey && targetActiveVal
            ? [
                `• *Herança Complementar do Tridente no ${c7TargetCatalog?.name || p.directionKingdomName}:* ${targetActiveVal}`,
                ...(targetPactoVal ? [`• *Preceito de Linhagem no ${c7TargetCatalog?.name || p.directionKingdomName}:* ${targetPactoVal}`] : []),
              ]
            : []),
          ...(conselhoVal ? [`• *Conselho Ancestral Direto para Sua Vida:* ${conselhoVal}`] : []),
          ``,
          `🎩🌹 *3. O Casal de Entidades da Sua Raiz (Quem Governa e Protege Sua Coroa na 7ª Caída):*`,
          `Na Quimbanda Ypykuéra, todo ser humano possui um Par de Guardiões de Raiz que sustenta sua coroa espiritual, protege sua caminhada e responde pela sua ancestralidade. No seu jogo, apresentaram-se:`,
          ``,
          `🎩 *SEU EXU ANCESTRAL DE RAIZ: ${exuRaiz.toUpperCase()}*`,
          ...(exuRaizObj
            ? [
                `• *Título e Reino na Quimbanda:* ${exuRaizObj.meaning} (Reino de Regência: ${exuRaizObj.primaryKingdom.toUpperCase()})`,
                `• *Quem ele é e como protege seus caminhos:* ${exuRaizObj.description}`,
                ...(exuRaizObj.personalityArchetype
                  ? [
                      `• *Traços de ${exuRaiz} na sua própria personalidade:* ${exuRaizObj.personalityArchetype}`,
                    ]
                  : []),
                ...(exuRaizObj.ancestralRootRole
                  ? [
                      `• *O papel de ${exuRaiz} na sua linhagem e destino:* ${exuRaizObj.ancestralRootRole}`,
                    ]
                  : []),
                `• *Elementos de Afinidade:* Bebida: ${exuRaizObj.beverage} • Fumo: ${exuRaizObj.smoke} • Ervas: ${exuRaizObj.herbs.join(', ')}`,
                ...(exuRaizObj.oracleVoice
                  ? [`• 🗣️ *Recado Direto de ${exuRaiz} para Você:* _"${exuRaizObj.oracleVoice}"_`]
                  : []),
              ]
            : []),
          ``,
          `🌹 *SUA POMBAGIRA ANCESTRAL DE RAIZ: ${pombagiraRaiz.toUpperCase()}*`,
          ...(pombagiraRaizObj
            ? [
                `• *Título e Reino na Quimbanda:* ${pombagiraRaizObj.meaning} (Reino de Regência: ${pombagiraRaizObj.primaryKingdom.toUpperCase()})`,
                `• *Quem ela é, como encanta e como defende você:* ${pombagiraRaizObj.description}`,
                ...(pombagiraRaizObj.personalityArchetype
                  ? [
                      `• *Traços de ${pombagiraRaiz} nos seus sentimentos, intuição e temperamento:* ${pombagiraRaizObj.personalityArchetype}`,
                    ]
                  : []),
                ...(pombagiraRaizObj.ancestralRootRole
                  ? [
                      `• *O que ${pombagiraRaiz} cura, corta e abre na sua história:* ${pombagiraRaizObj.ancestralRootRole}`,
                    ]
                  : []),
                `• *Elementos de Afinidade:* Bebida: ${pombagiraRaizObj.beverage} • Fumo: ${pombagiraRaizObj.smoke} • Ervas: ${pombagiraRaizObj.herbs.join(', ')}`,
                ...(pombagiraRaizObj.oracleVoice
                  ? [`• 🗣️ *Recado Direto de ${pombagiraRaiz} para Você:* _"${pombagiraRaizObj.oracleVoice}"_`]
                  : []),
              ]
            : [])
        );
      }

      if (entry?.sacerdotalNotes) {
        clientLines.push(`• 📌 *Observação Sacerdotal do Tata Andyrá nesta Caída:* ${entry.sacerdotalNotes}`);
      }
    });

    // Explicação autêntica de Bate-Folha de Quimbanda para cada folha do jogo (com avisos de segurança)
    const QUIMBANDA_BATE_FOLHA_MAP: Record<string, string> = {
      'arruda': 'Folha quente de quebra de olho-gordo, inveja pesada e miasma espiritual; corta pragas lançadas e limpa o corpo de cargas negativas. (⚠️ Uso externo; gestantes e peles muito sensíveis devem usar bem diluída).',
      'guiné': 'Erva de corte e proteção espiritual; desmancha feitiçaria rasteira, afasta espíritos obsessores e cria um escudo contra mau-olhado. (⚠️ Uso exclusivamente externo; nunca ingerir).',
      'aroeira': 'Folha de fogo e guerra; usada para sacudimento pesado, quebra de demanda brava, afastamento de espíritos obsessores e fechamento de corpo. (⚠️ CUIDADO: Pode causar reação alérgica em peles sensíveis — use poucas folhas bem diluídas e teste um pingo no antebraço antes).',
      'espada-de-são-jorge': 'Folha de corte reto e defesa ativa; rasga larvas espirituais, corta demandas enviadas e protege o corpo e a entrada da casa. (⚠️ Uso exclusivamente externo; corte em pedaços sem esfregar a seiva na pele).',
      'espada de são jorge': 'Folha de corte reto e defesa ativa; rasga larvas espirituais, corta demandas enviadas e protege o corpo e a entrada da casa. (⚠️ Uso exclusivamente externo; corte em pedaços sem esfregar a seiva na pele).',
      'pinhão-roxo': 'Folha de força drástica contra feitiços, amarrações e vampirismo espiritual; neutraliza ataques ocultos e estanca perseguições. (⚠️ CUIDADO: A seiva leitosa é irritante — use apenas 2 ou 3 folhas inteiras sem espremer o leite, coe muito bem e nunca deixe cair nos olhos).',
      'pinhão roxo': 'Folha de força drástica contra feitiços, amarrações e vampirismo espiritual; neutraliza ataques ocultos e estanca perseguições. (⚠️ CUIDADO: A seiva leitosa é irritante — use apenas 2 ou 3 folhas inteiras sem espremer o leite, coe muito bem e nunca deixe cair nos olhos).',
      'casca de alho': 'Elemento de descarrego e cegamento de inimigos; repele espíritos obsessores, corta inveja sobre o dinheiro e limpa ambientes carregados.',
      'cebola roxa': 'Puxa para fora traições, fofocas, intrigas e cargas de feitiçaria lançadas contra o relacionamento ou comércio.',
      'folha de fogo': 'Folha quente de resposta rápida; queima amarrações, devolve demandas à origem e reativa a força de reação do corpo. (⚠️ CUIDADO: Folha quente; use pouca quantidade bem diluída e coe bem).',
      'pimenta-da-costa': 'Semente de comando e fogo na Quimbanda; esquenta o sangue espiritual, desperta a guarda e corta olho-gordo na hora. (⚠️ CUIDADO: Use apenas 3 a 7 sementinhas inteiras sem amassar para não arder a pele nem atingir olhos e mucosas).',
      'urtiga': 'Folha brava de defesa e contra-ataque; chicoteia e afasta espíritos parasitas e pessoas que tentam sugar sua força vital. (⚠️ CUIDADO REDOBRADO: Possui pelos urticantes que queimam e coçam forte a pele! Manuseie sem encostar a mão nua, ferva muito bem apenas 1 folha pequena e coe obrigatoriamente em pano fino ou filtro de café, ou substitua por outra erva da lista se tiver pele sensível/alergia).',
      'raiz de urtiga': 'Raiz de corte severo e defesa; arranca pela base vínculos de vampirismo espiritual e afasta inimigos ocultos. (⚠️ CUIDADO REDOBRADO: Ferva bem e coe obrigatoriamente em pano fino ou filtro de café; se tiver pele sensível ou alergia, substitua por outra erva da lista).',
      'mamona roxa': 'Folha tradicional de puxada de ebó; funciona como uma esponja que suga o carrego pesado e o feitiço grudado no corpo. (⚠️ CUIDADO: Planta de seiva forte — nunca ingira, use apenas 1 folha limpa sem o talo, coe bem e evite se tiver pele alérgica).',
      'bambu': 'Quebra demandas de vento, afasta espíritos errantes e cria uma barreira firme que não deixa o ataque inimigo derrubar você. (⚠️ Coe bem em pano ou peneira fina para retirar os pelinhos da folha).',
      'folha de bambu': 'Quebra demandas de vento, afasta espíritos errantes e cria uma barreira firme que não deixa o ataque inimigo derrubar você. (⚠️ Coe bem em pano ou peneira fina para retirar os pelinhos da folha).',
      'folha de chorão': 'Desata laços de tristeza profunda, luto antigo, abandono e choro acumulado no peito.',
      'cipó-chumbo': 'Corta amarrações afetivas ou espirituais e desfaz nós que prendem a vida da pessoa no mesmo lugar.',
      'picão-preto': 'Limpa o rastro dos pés e destranca caminhos terrestres que foram fechados por inveja ou praga.',
      'erva-tostão': 'Descarrega o peso que desce para as pernas e o ventre, renovando a vitalidade física após desgastes pesados.',
      'cipó-mil-homens': 'Raiz e cipó de alto poder na Quimbanda; afasta espíritos obsessores violentos, puxando toda carga para a terra. (⚠️ Uso exclusivamente externo; gestantes não devem utilizar).',
      'jurema-preta': 'Árvore sagrada de raiz e encantaria; firma a coroa espiritual, fortalece a intuição e conecta você à força da Mata e dos antepassados.',
      'vence-demanda': 'Folha de vitória em disputas; quebra forças contrárias no trabalho, na justiça e na vida pessoal, colocando você por cima da oposição.',
      'quebra-demanda': 'Desmancha trabalhos feitos contra seus caminhos e rompe bloqueios que travam seus negócios e sua paz.',
      'eucalipto': 'Limpa o cansaço espiritual, alivia o peso no peito e varre correntes de doença e tristeza do corpo.',
      'samambaia': 'Folha da mata fechada que esconde e protege o seu rastro contra os olhos de inimigos e invejosos.',
      'tiririca': 'Erva de resistência e corte de intriga; afasta pessoas interesseiras e protege o seu território.',
      'folha de fumo': 'Folha sagrada dos Guardiões (Petum); limpa miasmas densos, alimenta a força de Exu e Pombagira e impõe respeito no mundo invisível. (⚠️ Uso externo ou em defumação; no banho, use apenas 1 pedaço pequeno bem diluído para não dar tontura por absorção na pele).',
      'cipó-caboclo': 'Desamarra caminhos trancados e limpa o corpo de cargas adquiridas na rua ou no trabalho.',
      'dente-de-leão': 'Levanta o ânimo abatido, limpa o amargor de decepções passadas e abre espaço para novas oportunidades.',
      'erva-moura': 'Folha de Kalunga para esfriar feitiços quentes, puxar inflamações espirituais e limpar cargas de doença. (⚠️ Uso exclusivamente externo; planta tóxica se ingerida).',
      'fedegoso': 'Erva forte de cemitério e encruzilhada para afastar cobranças espirituais, pragas rogadas e espíritos obsessores. (⚠️ Uso exclusivamente externo).',
      'losna': 'Erva amarga de Pombagira e da Kalunga; corta ilusões, rompe laços com ex-parceiros ou amores tóxicos e aguça a visão espiritual. (⚠️ Uso externo no banho; gestantes devem evitar).',
      'comigo-ninguém-pode': 'Folha de guarda implacável; barra a entrada de inveja, feitiço e traição na sua casa e no seu caminho. (⚠️ ATENÇÃO MÁXIMA: Planta tóxica e cáustica — NUNCA jogue no corpo em banho nem ingira! Uso exclusivo em vaso de guarda ou ritual de chão).',
      'barba-de-velho': 'Limpa mágoas familiares antigas e traz sabedoria e paciência na condução do destino.',
      'cipó-cruz': 'Fecha o corpo contra feitiçaria enviada e protege o sangue contra perdas de vitalidade.',
      'gengibre': 'Raiz quente de movimento e dinheiro; esquenta os caminhos frios, desperta a coragem e acelera a entrada de negócios.',
      'hortelã-pimenta': 'Refresca a cabeça cansada, clareia as ideias para tomar decisões certas e movimenta a sorte financeira.',
      'abre-caminho': 'Folha clássica para destrancar portas de emprego, comércio, clientes e novas oportunidades materiais.',
      'levante': 'Erva para levantar quem está caído; recupera a força do corpo, o ânimo moral e a disposição para vencer.',
      'elevante': 'Erva para levantar quem está caído; recupera a força do corpo, o ânimo moral e a disposição para vencer.',
      'manjericão roxo': 'Folha de equilíbrio, realeza e firmeza da coroa; traz paz para a cabeça, afasta confusão e fortalece o vínculo com seus Guardiões.',
      'manjericão-roxo': 'Folha de equilíbrio, realeza e firmeza da coroa; traz paz para a cabeça, afasta confusão e fortalece o vínculo com seus Guardiões.',
      'manjericão branco': 'Folha de pacificação da coroa espiritual, clareza de pensamento e proteção do lar.',
      'manjericão': 'Folha de equilíbrio, realeza e firmeza da coroa; traz paz para a cabeça e fortalece o vínculo com seus Guardiões.',
      'louro': 'Folha de triunfo, ouro e prestígio; atrai dinheiro, vitória comercial, reconhecimento e respeito profissional.',
      'alecrim': 'Erva de clareza, saúde e prosperidade; limpa a tristeza, afasta o cansaço mental e abre caminhos com firmeza.',
      'vence-tudo': 'Folha de confirmação de vitória para superar obstáculos difíceis no trabalho, na justiça e na vida financeira.',
      'folha da fortuna': 'Ímã de fartura material, retenção de dinheiro e multiplicação de ganhos honestos.',
      'alfazema': 'Erva de pacificação e limpeza suave; acalma o coração angustiado, melhora o sono e traz harmonia para dentro de casa.',
      'rosas vermelhas': 'Flor de poder, encanto, sedução e paixão das Pombagiras; desperta o magnetismo pessoal, o amor-próprio e a atração afetiva.',
      'rosa vermelha': 'Flor de poder, encanto, sedução e paixão das Pombagiras; desperta o magnetismo pessoal, o amor-próprio e a atração afetiva.',
      'rosas brancas': 'Flor de paz, respeito ancestral e limpeza do coração; acalma conflitos, honra a linhagem e traz serenidade à cabeça.',
      'rosa branca': 'Flor de paz, respeito ancestral e limpeza do coração; acalma conflitos, honra a linhagem e traz serenidade à cabeça.',
      'jasmim': 'Flor de encanto e sedução; atrai olhares favoráveis, adoça relacionamentos e abre portas pela simpatia e diplomacia.',
      'macela': 'Acalma os nervos desgastados, devolve o sono tranquilo e alivia o aperto no peito causado por preocupações.',
      'algodoeiro': 'Folha de prosperidade firme e proteção da família, cobrindo o corpo com paz e estabilidade.',
      'canela': 'Especiaria quente de ouro e paixão; esquenta a vida amorosa, chama clientes, movimenta vendas e atrai dinheiro rápido.',
      'cravo-da-índia': 'Atrai dinheiro, firma a palavra nos negócios e corta a inveja de quem olha para o seu progresso.',
      'anis-estrelado': 'Aguça a intuição, avisa em sonhos sobre traições ou oportunidades e traz sorte em negociações.',
      'erva-doce': 'Adoça o gênio, acalma brigas dentro de casa e atrai convivência harmoniosa no amor e na família.',
      'malva-rosa': 'Folha de encanto afetivo, carinho e reconciliação; suaviza mágoas e fortalece o poder de atração.',
      'dama-da-noite': 'Flor de mistério e magnetismo noturno das Pombagiras; desperta o poder de sedução e o domínio emocional.',
      'patchouli': 'Erva de magnetismo sexual, atração amorosa e chamada de ouro no Reino da Lira.',
      'hibisco': 'Flor quente que tira a vida amorosa e financeira do marasmo, despertando desejo, movimento e atitude.',
      'amora': 'Folha que corta a amargura afetiva e ajuda a encerrar ciclos de sofrimento no amor.',
      'pitanga': 'Folha de movimento e direção; abre os olhos para enxergar boas oportunidades e afasta a estagnação.',
      'baunilha': 'Elemento de sedução e doçura que atrai prosperidade, clientes e harmonia afetiva.',
      'poejo': 'Limpa o cansaço acumulado no corpo e traz leveza para atravessar fases de pressão.',
      'sálvia': 'Folha de limpeza profunda e sabedoria; corta energias paradas e traz firmeza de pensamento.',
      'camomila': 'Acalma a agitação nervosa, esfria cabeças quentes e restaura a paz no ambiente familiar.',
      'verbena': 'Erva de encanto, sorte e abertura de portas sociais e amorosas.',
      'mirra': 'Resina sagrada de proteção ancestral e limpeza pesada; afasta espíritos perturbadores e consagra o ambiente.',
      'benjoim': 'Resina de purificação e atração de prosperidade, limpando o rastro de tristeza dentro do lar.',
      'folha de laranjeira': 'Acalma o coração aflito, tira a insônia e traz leveza para a mente e para o lar.',
      'noz-moscada': 'Semente de sorte, proteção de carteira e abertura de visão estratégica nos negócios.',
      'peregum': 'Folha sagrada de sacudimento e vitória; limpa o corpo de demandas e firma a presença dos Guardiões.',
      'folha de mangueira': 'Folha de cobertura e fartura; protege a casa e sustenta a estabilidade material da família.',
      'folhas de mangueira': 'Folha de cobertura e fartura; protege a casa e sustenta a estabilidade material da família.',
      'figueira': 'Árvore de fundamento dos Cruzeiros e das Matas; firma a raiz, dá resistência nas provações e protege contra traições.',
      'folhas de figueira': 'Folha de fundamento dos Cruzeiros e das Matas; firma a raiz, dá resistência nas provações e protege contra traições.',
      'rosa escura': 'Flor de realeza e mistério das Pombagiras de Kalunga; corta ilusões afetivas, impõe respeito e fortalece o poder pessoal.',
      'cipreste': 'Árvore guardiã da Kalunga; absorve cargas de luto, afasta espíritos obsessores e fecha o corpo contra feitiços de cemitério.',
      'mamona': 'Folha tradicional de puxada de ebó; funciona como uma esponja que suga o carrego pesado e o feitiço grudado no corpo. (⚠️ CUIDADO: Planta de seiva forte — nunca ingira, use apenas 1 folha limpa sem o talo, coe bem e evite se tiver pele alérgica).',
      'girassol': 'Flor solar de abertura, ouro, visibilidade e prosperidade; ilumina o caminho profissional e afasta a estagnação.',
      'olíbano': 'Resina sagrada de elevação espiritual, limpeza da mente e proteção da coroa.',
      'sândalo': 'Madeira aromática de magnetismo, pacificação e sintonia fina com os Guardiões.',
      'artemísia': 'Erva de visão espiritual e corte de laços afetivos doentios; desperta a intuição das Pombagiras.',
      'alevante': 'Erva para levantar quem está caído; recupera a força do corpo, o ânimo moral e a disposição para vencer.',
      'oriri': 'Folha de refrigério e calma para a coroa espiritual, tirando dores de cabeça e agitação mental.',
      'colônia': 'Folha de proteção da cabeça e pacificação emocional após grandes conflitos ou choques.',
    };

    const explainHerbsForClient = (herbNames: string[], isPositiveBath: boolean) => {
      return herbNames.slice(0, 6).map((hName) => {
        const clean = hName.toLowerCase().trim();
        const exactOrPartial =
          QUIMBANDA_BATE_FOLHA_MAP[clean] ||
          Object.entries(QUIMBANDA_BATE_FOLHA_MAP).find(
            ([k]) => clean.includes(k) || k.includes(clean)
          )?.[1];
        if (exactOrPartial) {
          return `  ◦ *${hName}:* ${exactOrPartial}`;
        }
        return `  ◦ *${hName}:* Folha ritual para ${isPositiveBath ? 'abertura de caminhos, atração de prosperidade e fortalecimento da guarda' : 'descarrego pesado, quebra de inveja e limpeza de peso espiritual'}.`;
      });
    };

    clientLines.push(
      `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `🕯️ *RECOMENDAÇÕES GERAIS DO JOGO, CUIDADOS DIÁRIOS, BANHOS E COMO SE CONECTAR DE VERDADE*`,
      `_(Orientações do Tata Quimbanda Andyrá para você aplicar no seu dia a dia com segurança)_`,
      ``,
      `*1. COMO SE CONECTAR DE VERDADE COM SEUS GUARDIÕES (DÚVIDAS NORMAIS DE QUEM BUSCA APOIO ESPIRITUAL):*`,
      `Muita gente procura ajuda espiritual mas tem receio de errar, acha que não sabe rezar ou tem medo de Exu e Pombagira. Quem domina os rituais pesados de chão é o Tata no terreiro, mas **a sua conexão pessoal de amor, respeito e confiança com ${exuRaiz} e ${pombagiraRaiz} é construída no seu dia a dia** assim:`,
      `• *“Eu não sei rezar bonito. Como devo falar com Exu e Pombagira?”*`,
      `  Exu e Pombagira não querem palavras difíceis nem rezas decoradas. Eles conhecem o seu coração antes de você abrir a boca. Fale com *${exuRaiz}* e *${pombagiraRaiz}* como quem conversa com um pai, uma mãe e um amigo leal de guerra: sem medo, sem vergonha dos seus desejos humanos (amor, dinheiro, justiça, proteção) e com total sinceridade.`,
      `• *“Como faço minha saudação semanal para criar vínculo com eles?”*`,
      `  Toda **segunda-feira** (ou sempre que precisar de força antes de sair de casa), após tomar seu banho, fique de pé e diga em voz firme ou em pensamento claro: *"Laroyê ${exuRaiz}! Salve a sua força e a sua guarda na minha vida! Mojubá ${pombagiraRaiz}! Salve o seu encanto, a sua visão e a sua proteção no meu caminho!"*. Peça que tirem da sua frente pessoas falsas, abram suas portas e caminhem à sua frente.`,
      `• *“Posso acender vela ou colocar bebida para eles dentro de casa? Como fazer com respeito?”*`,
      `  **Pode e deve sim!** Exu e Pombagira **são os seus Ancestrais e Guardiões de sangue e coroa** — tratá-los como se não pudessem entrar dentro do seu lar é preconceito de doutrina alheia que não compreende a Quimbanda. Se você tiver um **local apropriado, limpo, digno e seguro dentro da sua casa** (um canto reservado de respeito, um altar ou aparador firme, apenas evitando o banheiro), você pode e deve colocar **1 copo com água limpa**, **1 taça/copo com a bebida deles** (*${exuRaizObj?.beverage || 'cachaça/whisky'}* para ${exuRaiz} ou *${pombagiraRaizObj?.beverage || 'champanhe/vinho/licor'}* para ${pombagiraRaiz}) e acender **1 vela branca, vermelha ou preta** em um pires seguro, conversando com seus Ancestrais de coração aberto. (Apenas trabalhos pesados de corte de demanda e ebós de rua exigem a mão do Tata no Terreiro).`,
      `• *“Como eu sei que eles estão me ouvindo e caminhando comigo?”*`,
      `  Os Guardiões de Quimbanda respondem através de sinais muito claros: aquela intuição forte que avisa no peito *"não confie naquela pessoa"* ou *"não vá por aquele lugar"*, sonhos que mostram a verdade de uma situação, livramentos de última hora, máscaras de pessoas falsas caindo na sua frente e uma força súbita de ânimo quando você achava que ia cair.`,
      ``,
      `*2. CUIDADOS DIÁRIOS E POSTURA DE VIDA RECOMENDADOS PELO SEU JOGO:*`,
      `• *A Lei do Segredo (Bico Calado):* O maior inimigo de um caminho aberto é a língua solta. Não conte seus planos financeiros, quanto você ganha, seus projetos, sua vida amorosa e muito menos os cuidados ou trabalhos espirituais que você está fazendo para ninguém. O que ninguém sabe, a inveja não alcança.`,
      `• *Ao Sair e ao Entrar em Casa:* Ao cruzar a porta da rua pela manhã, peça que *${exuRaiz}* e *${pombagiraRaiz}* vão na frente abrindo seus caminhos. Ao voltar da rua (especialmente se passou por hospitais, velórios, brigas ou lugares pesados), tire os sapatos na entrada e tome seu banho antes de deitar na sua cama.`,
      `• *Cuidado com sua Casa e sua Cabeça:* Evite trazer para dentro da sua intimidade pessoas que vivem reclamando da vida ou que demonstram inveja disfarçada de elogio, e não permita que qualquer pessoa coloque a mão no topo da sua cabeça.`,
      ``,
      `*3. SEUS BANHOS DE ERVAS EM CASA (SIMPLES, SEGUROS E PASSO A PASSO):*`,
      `Os banhos de ervas servem para limpar o peso da sua aura, acalmar a mente e despertar o magnetismo do seu corpo. Siga esta ordem simples em casa:`,
      `⚠️ *AVISO IMPORTANTE DE CUIDADO E SEGURANÇA COM AS ERVAS (LEIA ANTES DE PREPARAR):*`,
      `  ◦ *Uso Exclusivamente Externo:* Jamais beba ou ingira qualquer banho ritual e evite o contato da água com olhos, boca e mucosas.`,
      `  ◦ *Cuidado com Ervas Bravas, Urticantes ou Alergênicas (especialmente Urtiga, Aroeira, Pinhão-Roxo, Mamona, Comigo-Ninguém-Pode e Pimenta):* Você **não precisa usar todas as ervas listadas** (basta escolher 3 folhas seguras que tenha facilidade de encontrar). Folhas como a **Urtiga** possuem pelos urticantes que queimam e coçam intensamente a pele; o **Pinhão-Roxo** e a **Aroeira** possuem seiva forte que pode causar alergia em peles sensíveis; e **Comigo-Ninguém-Pode** jamais deve ir ao banho. Se for utilizar *Urtiga*, *Aroeira* ou *Pinhão-Roxo*, manuseie com luva/pegador, use pouquíssima quantidade muito bem fervida e **coe obrigatoriamente em um pano fino ou filtro de papel**. Se tiver pele sensível, alergia ou for gestante, **não use urtiga nem folhas cáusticas** — use apenas as demais ervas suaves da lista e sempre pingue um pouco da água no antebraço antes para testar sua pele.`,
      ...(ervasCorteList.length > 0
        ? [
            ``,
            `🛁 *PASSO 1 — Banho de Limpeza e Descarrego (Fazer Primeiro para Tirar Peso e Inveja):*`,
            `• *Ervas indicadas pelo seu jogo (escolha 3 delas, respeitando os avisos de segurança acima):* *${ervasCorteList.slice(0, 6).join(', ')}*`,
            `• *Para que serve cada folha na sua limpeza e cuidados ao usar:*`,
            ...explainHerbsForClient(ervasCorteList, false),
            `• *Como preparar e tomar:* Ferva 1,5 litro de água limpa, desligue o fogo, coloque um punhado das 3 ervas escolhidas e tampe por 15 minutos. Coe muito bem as folhas em peneira fina ou pano limpo (jogue o bagaço das ervas no lixo fechado ou na terra). Tome seu banho normal de higiene e, por último, jogue essa água de ervas **exclusivamente do pescoço para baixo** (nunca jogue banho de descarrego na cabeça), pedindo que todo olho-gordo, cansaço, ansiedade e bloqueio escorram pelo ralo. Faça à noite (1 ou 3 noites seguidas).`,
          ]
        : []),
      ...(ervasFirmezaList.length > 0
        ? [
            ``,
            `✨ *PASSO 2 — Banho de Abertura, Atração, Doçura e Força (Fazer Após o Banho de Limpeza):*`,
            `• *Ervas indicadas pelo seu jogo (escolha 3 delas):* *${ervasFirmezaList.slice(0, 6).join(', ')}*`,
            `• *Para que serve cada folha na sua abertura:*`,
            ...explainHerbsForClient(ervasFirmezaList, true),
            `• *Como preparar e tomar:* No dia seguinte ao banho de limpeza, aqueça 1,5 litro de água, desligue o fogo, coloque as ervas de abertura e abafe por 15 minutos. Coe e, após seu banho normal, despeje devagar **do pescoço para baixo**, saudando *${exuRaiz}* e *${pombagiraRaiz}* e mentalizando caminhos abertos, encanto amoroso, entrada de dinheiro e saúde firme. Deixe secar naturalmente no corpo ou enxugue sem esfregar.`,
          ]
        : []),
      ``,
      `*4. DEFUMAÇÃO SIMPLES PARA LIMPAR E ABENÇOAR SUA CASA:*`,
      `• *Quando sentir a casa pesada, com brigas, insônia ou estagnação (Defumação de Limpeza):* Coloque em uma vasilha segura com brasa de carvão vegetal um pouco de **pó de café, casca de alho seca e arruda seca** (ou mirra). Comece **lá do fundo da casa caminhando até a porta da rua**, passando a fumaça pelos cantos e mandando embora toda carga negativa e inveja.`,
      `• *Para atrair dinheiro, clientes, paz, harmonia e amor (Defumação de Abertura):* Após limpar, coloque na brasa **canela em pau, cravo-da-índia, folhas de louro e alecrim** (ou alfazema). Comece **da porta de entrada caminhando para dentro da casa**, chamando prosperidade, doçura e a proteção dos seus guardiões.`,
      ``,
      `*5. O QUE É TRABALHO ESPIRITUAL DO TATA ANDYRÁ NO TERREIRO (INTERVENÇÃO SACERDOTAL):*`,
      `Os banhos, defumações e cuidados acima são a sua parte em casa para manter seu corpo limpo e conectado. Já **os Trabalhos Espirituais de Terreiro (cortes de demanda, desmanche de feitiços, aberturas de caminho no chão e trabalhos específicos para "${targetReason}") são realizados exclusivamente pelo Tata Quimbanda Andyrá no Templo**, pois exigem mão sacerdotal iniciada, tronqueira firmada e elementos consagrados. No seu jogo, o Oráculo apontou:`,
      ...(portasDeCorte.length > 0
        ? [
            `• ⚠️ *Caídas que Saíram em Alerta/Bloqueio [−] e Pedem Trabalho de Corte e Desbloqueio no Terreiro (${portasDeCorte.length}):*`,
            ...portasDeCorte.map(
              (p) =>
                `  ◦ *${p.caidaNumero}ª Caída (${p.caidaTitulo.split(':')[1]?.trim() || p.caidaTitulo}):* Pede intervenção espiritual de corte e abertura na força do *${p.reinoNome}* com *${p.chosenEntityName || 'Guardião da Porta'}* para destrancar esta área.`
            ),
          ]
        : [
            `• ✅ *Caminhos sem Bloqueio Crítico:* Todas as 7 caídas responderam positivas [+], não exigindo trabalhos pesados de desmanche.`,
          ]),
      `• 🔥 *Direcionamento para o Seu Objetivo Principal ("${targetReason}"):*`,
      `  ◦ Converse diretamente com o **Tata Quimbanda Andyrá** para alinhar os trabalhos espirituais no Terreiro na força de **${exuRaiz}**, **${pombagiraRaiz}** e dos Guardiões que responderam na sua mesa.`,
      ``,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `*Ngunzo! Laroyê Exu! Mojubá Pombagira!*`,
      `🔱 *Tata Quimbanda Andyrá — Quimbanda Ypykuéra (Família Ka'auna)*`
    );

    // ------------------------------------------------------------------------
    // 2. MONTAGEM DA CÓPIA DO TATA (PRONTUÁRIO LIMPO, DIRETO E FÁCIL DE LER)
    // ------------------------------------------------------------------------
    const caidasDeCorte = targetPrescriptions
      .filter((p) => p.maioral === 'negative')
      .map((p) => `${p.caidaNumero}ª (${p.caidaTitulo.split(':')[1]?.trim() || p.caidaTitulo} — ${p.chosenEntityName || p.reinoNome})`);
    const caidasDeFirmeza = targetPrescriptions
      .filter((p) => p.maioral === 'positive')
      .map((p) => `${p.caidaNumero}ª (${p.caidaTitulo.split(':')[1]?.trim() || p.caidaTitulo} — ${p.chosenEntityName || p.reinoNome})`);

    const tataLines: string[] = [
      `🔒 *PRONTUÁRIO DO TATA — FICHA DE MESA & RECEITUÁRIO DE CHÃO* 🔒`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `📋 *1. FICHA DO CLIENTE & RESUMO RÁPIDO DO JOGO*`,
      `• *Cliente:* ${targetName} ${targetBirth ? `| *Nasc:* ${targetBirth}` : ''} ${targetPhone ? `| *Tel:* ${targetPhone}` : ''}`,
      `• *Data:* ${targetDate} | *Objetivo da Consulta:* ${targetReason}`,
      ...(targetNotes ? [`• 🔒 *Anotações Gerais do Tata:* ${targetNotes}`] : []),
      `• *Casal de Raiz da Coroa (7ª Caída):* 🎩 Exu: *${exuRaiz}* | 🌹 Pombagira: *${pombagiraRaiz}*`,
      `• *Placar da Mesa:* ${posCount} Positivas [+] × ${negCount} Negativas [−]`,
      `• ⚠️ *Caídas que Exigem CORTE / EBÓ [−] (${caidasDeCorte.length}):* ${caidasDeCorte.length > 0 ? caidasDeCorte.join(' | ') : 'Nenhuma'}`,
      `• ✅ *Caídas em FIRMEZA [+] (${caidasDeFirmeza.length}):* ${caidasDeFirmeza.length > 0 ? caidasDeFirmeza.join(' | ') : 'Nenhuma'}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      ``,
      `🔱 *2. LEITURA DIRETA E RECEITA DE CHÃO DAS 7 CAÍDAS (1ª A 7ª)*`,
    ];

    targetPrescriptions.forEach((p) => {
      const entry = targetCaidas.find((c) => c.stepNumber === p.caidaNumero);
      const originKey = normalizeKingdomKey(entry?.rulingKingdomKey || p.reinoKey);
      const originCatalog = catalogKingdoms.find((k) => k.id === originKey);
      const kingdomCaida = originCatalog?.oracleCaidas7?.find((c) => c.caidaNumber === p.caidaNumero);

      const isPos = p.maioral === 'positive';
      const isCara = p.coinFace === 'cara';
      const guardiaoNome = p.chosenEntityName || entry?.chosenEntity || 'Legião do Reino';
      const ervasDaCaida = (isPos ? p.ervasMornasFirmeza : p.ervasQuentesCorte).join(', ');

      const targetKey = normalizeKingdomKey(entry?.directionKingdomKey || p.directionKingdomKey || p.reinoKey);
      const targetCatalog = catalogKingdoms.find((k) => k.id === targetKey);
      const comb = getKingdomCombinationByKeys(originKey, targetKey);

      const getItemVal = (keyMatch: string) =>
        kingdomCaida?.items?.find((it) => it.key.toLowerCase().includes(keyMatch.toLowerCase()))?.value || '';

      const nucleoVal = getItemVal('Núcleo');
      const arquetipoVal = getItemVal('Arquétipo');
      const posVal = getItemVal('Positivo') || getItemVal('Maioral +') || getItemVal('Vitória');
      const negVal = getItemVal('Negativo') || getItemVal('Maioral −') || getItemVal('Derrota');
      const caraVal = getItemVal('Cara');
      const coroaVal = getItemVal('Coroa');
      const conselhoVal = getItemVal('Conselho') || getItemVal('Como vencer') || getItemVal('O que pode mudar');
      const previsaoVal = getItemVal('Previsão') || getItemVal('Tendência') || getItemVal('O que pode mudar');
      const inimigoVal = getItemVal('Inimigo');
      const pactoRaizVal = getItemVal('Pacto de Raiz');

      const leituraDireta = isPos
        ? posVal || p.diagnosticoResumo
        : negVal || p.diagnosticoResumo;
      const causaDireta = isCara ? caraVal : coroaVal;
      const reflexoDireto = isCara ? coroaVal : caraVal;

      tataLines.push(
        `\n--------------------------------------------------`,
        `🔥 *${p.caidaNumero}ª CAÍDA — ${p.caidaTitulo.split(':')[1]?.trim().toUpperCase() || p.caidaTitulo.toUpperCase()}* ${isPos ? '✅ [POSITIVO +]' : '⚠️ [NEGATIVO − / CORTE]'}`,
        ...(entry?.customQuestion ? [`• *Pergunta:* "${entry.customQuestion}"`] : []),
        `• *Queda na Mesa:* ${entry?.openCowries || 1} Búzio(s) (${p.reinoNome}) ➔ Tridente em ${p.directionKingdomName || p.reinoNome} | Moeda: *${isCara ? 'CARA (Espiritual)' : 'COROA (Material)'}*`,
        ...(originCatalog?.keyPhrase ? [`• *Frase-Chave do ${originCatalog.name}:* _"${originCatalog.keyPhrase}"_`] : []),
        ...(nucleoVal ? [`• *Núcleo / Personalidade:* ${nucleoVal}`] : []),
        ...(arquetipoVal ? [`• *Arquétipo de Conduta:* ${arquetipoVal}`] : []),
        `• *Situação Real (${isPos ? 'Caminho Aberto [+]' : 'Em Alerta [−]'}):* ${leituraDireta}`,
        `• *${isPos ? 'Ponto de Sombra a vigiar' : 'Potencial a resgatar'}:* ${isPos ? negVal : posVal}`,
        `• *Raiz da Causa (${isCara ? 'CARA — Espiritual' : 'COROA — Material'}):* ${causaDireta}`,
        ...(reflexoDireto ? [`• *Reflexo ${isCara ? 'na prática (Coroa)' : 'no campo espiritual (Cara)'}:* ${reflexoDireto}`] : []),
        ...(inimigoVal ? [`• *Perfil do Inimigo / Oposição:* ${inimigoVal}`] : []),
        ...(pactoRaizVal ? [`• *Pacto de Raiz & Linhagem:* ${pactoRaizVal}`] : []),
        ...(comb ? [`• *Cruzamento (${comb.title} — ${comb.formula}):* ${comb.summary} (${isPos ? comb.positive : comb.tension})`] : []),
        ...(originKey !== targetKey && targetCatalog ? [`• *Para onde caminha no ${targetCatalog.name}:* ${(() => { const tc = targetCatalog.oracleCaidas7?.find((c) => c.caidaNumber === p.caidaNumero); const gv = (km: string) => tc?.items?.find((it) => it.key.toLowerCase().includes(km.toLowerCase()))?.value || ''; return isPos ? (gv('Positivo') || gv('Maioral +') || gv('Vitória')) : (gv('Negativo') || gv('Maioral −') || gv('Derrota')); })()}`] : []),
        ...(previsaoVal ? [`• *Previsão / Tendência:* ${previsaoVal}`] : []),
        ...(conselhoVal ? [`• *Conselho do ${p.reinoNome}:* ${conselhoVal}`] : []),
        ...(originCatalog?.whenFavorable?.length ? [`• *O que fortalece:* ${originCatalog.whenFavorable.slice(0, 4).join(' • ')}.`] : []),
        ...(originCatalog?.whenTension?.length ? [`• *Armadilhas a cortar:* ${originCatalog.whenTension.slice(0, 4).join(' • ')}.`] : []),
        `• *Guardião na Frente:* *${guardiaoNome}*`,
        `• *TRABALHO DE CHÃO DO TATA:*`,
        `  ◦ *Operação:* ${isPos ? 'Firmeza / Alimentação de Ngunzo (+)' : 'Ebó / Macumba de Corte e Desmanche (−)'}`,
        `  ◦ *Local de Arriada:* ${p.localDeEntrega}`,
        `  ◦ *Padê e Elementos no Alguidar:* ${p.oferendaPade}`,
        `  ◦ *Ato Ritual da Caída:* ${p.atoLiturgico}`,
        `  ◦ *Ervas:* ${ervasDaCaida}`,
        `  ◦ *Dia, Lua & Corte Animal:* ${p.diaDaSemana.split('•')[0].trim()} • ${p.faseDaLua} • ${p.tipoDeSacrificioAnimal}`,
        ...(entry?.sacerdotalNotes ? [`  ◦ 🔒 *Nota do Tata:* ${entry.sacerdotalNotes}`] : [])
      );
    });

    tataLines.push(
      `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `🌿 *3. LISTA RÁPIDA DE MATERIAIS & ORDEM DOS TRABALHOS NO TERREIRO*`,
      `• *Ervas de Descarrego / Corte da Consulta:* ${ervasCorteList.length > 0 ? ervasCorteList.join(', ') : 'Nenhuma caída negativa'}`,
      `• *Ervas de Abertura / Firmeza da Consulta:* ${ervasFirmezaList.length > 0 ? ervasFirmezaList.join(', ') : 'Nenhuma caída positiva'}`
    );

    if (synthesis && synthesis.priorityOrder.length > 0) {
      tataLines.push(``, `⚡ *Ordem de Execução Recomendada no Terreiro:*`);
      synthesis.priorityOrder.forEach((step) => {
        tataLines.push(`${step.step}. *${step.title}:* ${step.instruction}`);
      });
    }

    return {
      clientText: clientLines.join('\n'),
      tataText: tataLines.join('\n'),
    };
  };

  // Copiar Relatório para Cliente ou para o Tata
  const handleCopyWhatsAppReport = (fullSecret: boolean = false, targetRecord?: TataConsultationRecord) => {
    const { clientText, tataText } = buildOrganizedReports(targetRecord);
    const textToCopy = fullSecret ? tataText : clientText;
    navigator.clipboard.writeText(textToCopy);
    showToast(
      fullSecret
        ? '🔒 Cópia Completa do Tata (Prontuário & Chão) copiada!'
        : '📱 Cópia do Cliente (WhatsApp organizado) copiada!'
    );
  };

  // Exportar PDF organizado e legível para o Cliente ou para o Tata
  const handleExportPdfReport = (
    mode: 'client' | 'tata' = 'client',
    targetRecord?: TataConsultationRecord,
    customTextOverride?: string
  ) => {
    const targetCaidas = targetRecord ? targetRecord.caidas : caidas;
    const targetName = targetRecord ? targetRecord.consultantName : consultantName.trim() || 'Consulente';
    const targetBirth = targetRecord ? targetRecord.consultantBirthDate : consultantBirthDate.trim();
    const targetPhone = targetRecord ? targetRecord.consultantPhone : consultantPhone.trim();
    const targetReason =
      targetRecord
        ? targetRecord.consultationReason || 'Consulta Ritual das 7 Portas'
        : consultationReason.trim() || 'Consulta Ritual das 7 Portas';
    const targetDate = targetRecord
      ? new Date(targetRecord.timestamp).toLocaleDateString('pt-BR')
      : new Date().toLocaleDateString('pt-BR');

    const c7 = targetCaidas.find((c) => c.stepNumber === 7) || targetCaidas[6];
    const c7Info = c7
      ? getEntitiesForCast({
          fallNumber: 7,
          openCowries: c7.openCowries,
          maioral: c7.maioral,
          coin: c7.coinFace === 'cara' ? 'espiritual' : 'material',
          polarity: c7.polarity,
          tridentDirection: c7.tridentDirection,
        })
      : null;

    const exuRaiz =
      c7?.customAncestralExu?.trim() ||
      c7Info?.ancestralEntities.exuAncestral?.name ||
      'Exu de Raiz';
    const pombagiraRaiz =
      c7?.customAncestralPombagira?.trim() ||
      c7Info?.ancestralEntities.pombagiraAncestral?.name ||
      'Pombagira de Raiz';

    const posCount = targetCaidas.filter((c) => c.maioral === 'positive').length;
    const negCount = targetCaidas.length - posCount;

    const { clientText, tataText } = buildOrganizedReports(targetRecord);
    const textToRender = customTextOverride || (mode === 'client' ? clientText : tataText);

    const savedFile = exportConsultationPdf(textToRender, {
      consultantName: targetName,
      consultantBirth: targetBirth,
      consultantPhone: targetPhone,
      consultationDate: targetDate,
      consultationReason: targetReason,
      exuRaiz,
      pombagiraRaiz,
      posCount,
      negCount,
      mode,
    });

    showToast(
      mode === 'client'
        ? `📄 PDF da Consulta do Cliente baixado (${savedFile})!`
        : `📄 PDF do Prontuário do Tata baixado (${savedFile})!`
    );
  };

  const handleOpenCopyPreview = (initialTab: 'client' | 'tata' = 'client', targetRecord?: TataConsultationRecord) => {
    const { clientText, tataText } = buildOrganizedReports(targetRecord);
    setCopyPreviewModal({
      isOpen: true,
      activeTab: initialTab,
      clientText,
      tataText,
    });
  };

  // Gerar Parecer Sacerdotal de Apoio (Leitura clara e organizada 1ª a 7ª Caída sem bagunça)
  const buildLocalStructuredSupport = () => {
    const synthesis = generateCrossedTableSynthesis(allCastsForSynthesis, {
      exuAncestral: rootExuName,
      pombagiraAncestral: rootPombagiraName,
    });

    const lines: string[] = [
      `🔱 PARECER SACERDOTAL RESUMIDO DA CONSULTA — ${consultantName.trim() || 'Consulente'}`,
      `Motivo da Consulta: ${consultationReason.trim() || 'Consulta Geral das 7 Portas'}`,
      `Guardiões Ancestrais de Raiz (7ª Caída): 🎩 ${rootExuName} & 🌹 ${rootPombagiraName}`,
      `Balanço da Mesa: ${liveDossier.posCount} Caída(s) Aberta(s) [+] × ${liveDossier.negCount} em Alerta/Corte [−]`,
      ``,
      `1. LEITURA DIRETA DAS 7 CAÍDAS DO JOGO:`,
    ];

    liveDossier.all7Prescriptions.forEach((p) => {
      const entry = caidas.find((c) => c.stepNumber === p.caidaNumero);
      const originKey = normalizeKingdomKey(entry?.rulingKingdomKey || p.reinoKey);
      const originCatalog = catalogKingdoms.find((k) => k.id === originKey);
      const kingdomCaida = originCatalog?.oracleCaidas7?.find((c) => c.caidaNumber === p.caidaNumero);
      const isPos = p.maioral === 'positive';
      const isCara = p.coinFace === 'cara';

      const getItemVal = (keyMatch: string) =>
        kingdomCaida?.items?.find((it) => it.key.toLowerCase().includes(keyMatch.toLowerCase()))?.value || '';

      const leitura = isPos
        ? getItemVal('Positivo') || getItemVal('Maioral +') || getItemVal('Vitória') || p.diagnosticoResumo
        : getItemVal('Negativo') || getItemVal('Maioral −') || getItemVal('Derrota') || p.diagnosticoResumo;
      const causa = isCara ? getItemVal('Cara') : getItemVal('Coroa');
      const conselho = getItemVal('Conselho') || getItemVal('Como vencer') || getItemVal('O que pode mudar');

      lines.push(
        ``,
        `• ${p.caidaNumero}ª CAÍDA (${p.caidaTitulo.split(':')[1]?.trim() || p.caidaTitulo}) — ${p.reinoNome} ➔ ${p.directionKingdomName} [${isPos ? 'CAMINHO ABERTO +' : 'BLOQUEIO / CORTE −'} | Moeda: ${isCara ? 'Cara/Espiritual' : 'Coroa/Material'} | Guardião: ${p.chosenEntityName || 'Legião'}]:`,
        `  ◦ O que o Oráculo vê: ${leitura}`,
        ...(causa ? [`  ◦ Causa (${isCara ? 'Espiritual' : 'Material'}): ${causa}`] : []),
        ...(conselho ? [`  ◦ Conselho da Caída: ${conselho}`] : []),
        ...(entry?.sacerdotalNotes ? [`  ◦ Nota do Tata: ${entry.sacerdotalNotes}`] : [])
      );
    });

    if (synthesis) {
      lines.push(
        ``,
        `2. ORDEM DE PRIORIDADE NO TERREIRO:`,
        ...synthesis.priorityOrder.map((s) => `${s.step}. ${s.title}: ${s.instruction}`)
      );
    }

    return lines.join('\n');
  };

  const handleRequestSupport = async () => {
    setIsAiLoading(true);
    setAiError(null);

    try {
      const res = await fetch('/api/gemini/consultation-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consultantName: consultantName.trim() || 'Consulente',
          consultantBirthDate: consultantBirthDate.trim(),
          consultationReason:
            consultationReason.trim() || 'Consulta Geral de Orientação, Corte de Demanda e Abertura de Caminhos',
          caidas: caidas.map((c) => {
            const p = computeUnifiedPrescription(c);
            return {
              stepNumber: c.stepNumber,
              title: c.title,
              theme: c.theme,
              openCowries: c.openCowries,
              rulingKingdomKey: `${c.rulingKingdomName} (${c.rulingKingdomKey})`,
              tridentDirection: c.tridentDirection,
              directionKingdomKey: `${c.directionKingdomName} (${c.directionKingdomKey})`,
              maioral: c.maioral,
              coinFace: c.coinFace,
              polarity: c.polarity,
              chosenEntity: c.chosenEntity || p.chosenEntityName,
              sacerdotalNotes: c.sacerdotalNotes,
              prescription: {
                deliveryLocation: p.localDeEntrega,
                padeBase: p.oferendaPade,
                crossingTouch: p.complementoDoCruzamento,
                herbs: c.maioral === 'positive' ? p.ervasMornasFirmeza : p.ervasQuentesCorte,
                dayOfWeek: p.diaDaSemana,
                lunarPhase: p.faseDaLua,
                animalSacrifice: p.tipoDeSacrificioAnimal,
              },
            };
          }),
          notes: generalNotes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        // Se a chave de IA não estiver configurada no servidor, gera na hora o parecer sacerdotal estruturado das 7 Caídas
        const fallbackText = buildLocalStructuredSupport();
        setAiResultText(fallbackText);
        setIsEditingAiText(false);
        showToast('📜 Parecer Sacerdotal montado com base nas 7 Caídas da mesa!');
        return;
      }

      setAiResultText(data.rawText);
      setIsEditingAiText(false);
      showToast('✨ Parecer Sacerdotal gerado com sucesso!');
    } catch {
      const fallbackText = buildLocalStructuredSupport();
      setAiResultText(fallbackText);
      setIsEditingAiText(false);
      showToast('📜 Parecer Sacerdotal montado com base nas 7 Caídas da mesa!');
    } finally {
      setIsAiLoading(false);
    }
  };

  // Entidades compatíveis com a caída ativa e catálogo completo para edição livre
  const activeEntitiesList = ancestralEntities.filter(
    (e) =>
      e.primaryKingdom === activeCaida.rulingKingdomKey ||
      e.primaryKingdom === activeCaida.directionKingdomKey ||
      e.secondaryKingdoms?.includes(activeCaida.rulingKingdomKey) ||
      e.secondaryKingdoms?.includes(activeCaida.directionKingdomKey)
  );
  const allCatalogExus = useMemo(() => ancestralEntities.filter((e) => e.type === 'exu'), []);
  const allCatalogPombagiras = useMemo(
    () => ancestralEntities.filter((e) => e.type === 'pombagira'),
    []
  );

  const activeStepEntitiesInfo = useMemo(
    () => getEntitiesForCast(activeCastForBoard),
    [activeCastForBoard]
  );

  const caida7Entry = caidas.find((c) => c.stepNumber === 7) || caidas[6];
  const caida7EntitiesInfo = useMemo(() => {
    if (!caida7Entry) return null;
    return getEntitiesForCast({
      fallNumber: 7,
      openCowries: caida7Entry.openCowries,
      maioral: caida7Entry.maioral,
      coin: caida7Entry.coinFace === 'cara' ? 'espiritual' : 'material',
      polarity: caida7Entry.polarity,
      tridentDirection: caida7Entry.tridentDirection,
    });
  }, [caida7Entry]);

  const rootExuName =
    caida7Entry?.customAncestralExu?.trim() ||
    caida7EntitiesInfo?.ancestralEntities.exuAncestral?.name ||
    'Exu de Raiz';
  const rootPombagiraName =
    caida7Entry?.customAncestralPombagira?.trim() ||
    caida7EntitiesInfo?.ancestralEntities.pombagiraAncestral?.name ||
    'Pombagira de Raiz';

  const updateCaidaStep = (stepNum: number, changes: Partial<TataCaidaEntry>) => {
    setCaidas((prev) =>
      prev.map((c) => {
        if (c.stepNumber !== stepNum) return c;
        const nextEntry: TataCaidaEntry = {
          ...c,
          ...changes,
          isMounted: true,
        };
        const presc = computeUnifiedPrescription(nextEntry);
        nextEntry.prescription = {
          operationType: presc.maioral === 'positive' ? 'Firmeza de Ngunzo' : 'Ebó de Corte',
          deliveryLocation: presc.localDeEntrega,
          padeBase: presc.oferendaPade,
          crossingTouch: presc.complementoDoCruzamento || presc.atoLiturgico,
          herbs: presc.maioral === 'positive' ? presc.ervasMornasFirmeza : presc.ervasQuentesCorte,
          bathsAndSmokes: `${presc.modoPreparoBanho} | Defumação: ${presc.defumacao}`,
          liturgicalAction: presc.atoLiturgico,
          dayOfWeek: presc.diaDaSemana,
          lunarPhase: presc.faseDaLua,
          animalSacrifice: presc.tipoDeSacrificioAnimal,
          concreteElements: presc.exemploDeElementos,
        };
        return nextEntry;
      })
    );
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto bg-zinc-950 text-stone-200 rounded-3xl border border-amber-500/40 shadow-2xl p-4 sm:p-6 md:p-8 space-y-6 select-text">
      {/* Toast flutuante */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-[100000] px-4 py-3 bg-zinc-900 border border-amber-500/80 rounded-2xl shadow-2xl text-amber-200 text-xs font-semibold flex items-center gap-2"
          >
            <Sparkle className="w-4 h-4 text-amber-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CABEÇALHO ÚNICO E LIMPO */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-5 border-b border-zinc-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span className="text-amber-400 font-mono text-[11px] font-bold uppercase tracking-wider">
              Gabinete Sacerdotal • Tata Andyrá
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif text-amber-100 font-bold flex items-center gap-2.5">
            <Flame className="w-6 h-6 text-amber-500 shrink-0" />
            Atendimento do Tata & Oráculo Interativo
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenAdminModal && (
            <button
              type="button"
              onClick={onOpenAdminModal}
              className="px-3.5 py-2 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/60 text-amber-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
              title="Abrir Gerador e Registro de Todas as Senhas / Chaves Liberadas"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>🔑 Gerar & Registro de Senhas</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowMasterCodex(!showMasterCodex)}
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              showMasterCodex
                ? 'bg-amber-900/70 text-amber-100 border-amber-400 shadow-lg'
                : 'bg-zinc-900 hover:bg-zinc-800 text-amber-300 border-amber-500/40'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Protocolo & Relatório Mestre</span>
          </button>

          <button
            type="button"
            onClick={() => setShowOpeningPrayer(!showOpeningPrayer)}
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              showOpeningPrayer
                ? 'bg-red-900/70 text-amber-200 border-amber-500/80'
                : 'bg-zinc-900 hover:bg-zinc-800 text-amber-300 border-zinc-700'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Reza de Abertura</span>
          </button>

          <button
            type="button"
            onClick={() => setIsHistoryDrawerOpen(true)}
            className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-stone-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Clock className="w-4 h-4 text-amber-400" />
            <span>Consultas Salvas ({savedConsultations.length})</span>
          </button>

          <button
            type="button"
            onClick={handleNewConsultation}
            className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-stone-300 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Nova Consulta</span>
          </button>

          <button
            type="button"
            onClick={handleSaveConsultation}
            className="px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:brightness-110 text-black font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4 text-black" />
            <span>Salvar Consulta</span>
          </button>
        </div>
      </div>

      {/* PROTOCOLO MESTRE E RELATÓRIO DE INTELIGÊNCIA YPYKUÉRA (EXPANSÍVEL) */}
      <AnimatePresence>
        {showMasterCodex && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-gradient-to-br from-amber-950/40 via-zinc-950 to-black p-5 sm:p-6 rounded-2xl border-2 border-amber-500/60 space-y-4 shadow-2xl">
              <div className="flex items-start justify-between gap-3 border-b border-amber-800/50 pb-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                    Código de Fundamento & Auto-Instrução do Sistema
                  </span>
                  <h4 className="text-base md:text-xl font-serif font-bold text-amber-200 mt-0.5">
                    {YPYKUERA_INTELLIGENCE_CODEX.title}
                  </h4>
                  <p className="text-xs text-stone-300 mt-1">
                    {YPYKUERA_INTELLIGENCE_CODEX.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMasterCodex(false)}
                  className="text-xs text-stone-400 hover:text-stone-200 font-mono px-2.5 py-1 rounded bg-black/60 border border-zinc-800 cursor-pointer shrink-0"
                >
                  Fechar ✕
                </button>
              </div>

              <div className="bg-red-950/30 p-3.5 rounded-xl border border-red-800/50 text-xs md:text-sm font-serif italic text-amber-100 leading-relaxed">
                "{YPYKUERA_INTELLIGENCE_CODEX.bloodCovenant}"
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {YPYKUERA_INTELLIGENCE_CODEX.pillars.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="bg-black/90 p-4 rounded-xl border border-zinc-800 space-y-2.5"
                  >
                    <div className="border-b border-zinc-900 pb-2">
                      <span className="text-[10px] font-mono uppercase text-amber-400 font-bold">
                        Pilar {pillar.number}
                      </span>
                      <h5 className="text-sm font-serif font-bold text-stone-100">
                        {pillar.title}
                      </h5>
                      <p className="text-[11px] text-stone-400">{pillar.subtitle}</p>
                    </div>
                    <ul className="space-y-1.5 text-xs text-stone-300 leading-relaxed">
                      {pillar.rules.map((r, rIdx) => (
                        <li key={rIdx}>{r}</li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-zinc-900 text-[11px] text-emerald-300 font-mono">
                      <strong>Diretriz de Execução:</strong> {pillar.operationalDirective}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* REZA DE ABERTURA (EXPANSÍVEL SE CLICAR) */}
      <AnimatePresence>
        {showOpeningPrayer && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-gradient-to-br from-red-950/40 via-zinc-950 to-black p-5 rounded-2xl border border-amber-700/50 space-y-4">
              <div className="flex items-start justify-between gap-3 border-b border-amber-900/40 pb-3">
                <div>
                  <h4 className="text-base md:text-lg font-serif font-bold text-amber-200">
                    {ORACLE_OPENING_PRAYER.title}
                  </h4>
                  <p className="text-xs text-stone-400 font-serif italic">
                    {ORACLE_OPENING_PRAYER.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOpeningPrayer(false)}
                  className="text-xs text-stone-400 hover:text-stone-200 font-mono px-2.5 py-1 rounded bg-black/60 border border-zinc-800 cursor-pointer"
                >
                  Fechar ✕
                </button>
              </div>
              <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-900 text-xs text-stone-300 space-y-1.5 leading-relaxed">
                {ORACLE_OPENING_PRAYER.preparationSteps.map((step, sIdx) => (
                  <p key={sIdx}>{step}</p>
                ))}
              </div>
              <div className="bg-black/90 p-5 rounded-2xl border border-red-900/50 font-serif text-sm md:text-base text-amber-100/95 italic leading-relaxed whitespace-pre-line">
                {ORACLE_OPENING_PRAYER.prayerText}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. FICHA DO CONSULENTE */}
      <div className="bg-zinc-900/60 p-4 sm:p-5 rounded-2xl border border-zinc-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-2">
          <span className="text-xs font-mono uppercase text-amber-400 font-bold flex items-center gap-1.5">
            <User className="w-4 h-4 text-amber-400" />
            1. Ficha do Consulente
          </span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as TataConsultationRecord['status'])}
            className="bg-black border border-zinc-700 rounded-lg px-2.5 py-1 text-[11px] font-mono text-amber-300 outline-none"
          >
            <option value="em_andamento">● Em Andamento</option>
            <option value="ebos_pendentes">⚡ Trabalhos Pendentes</option>
            <option value="concluida">✓ Consulta Concluída</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] text-stone-400 mb-1">Nome do Consulente</label>
            <input
              type="text"
              value={consultantName}
              onChange={(e) => setConsultantName(e.target.value)}
              placeholder="Ex: João da Silva"
              className="w-full bg-black border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:border-amber-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] text-stone-400 mb-1">Data de Nascimento</label>
            <input
              type="text"
              value={consultantBirthDate}
              onChange={(e) => setConsultantBirthDate(e.target.value)}
              placeholder="DD/MM/AAAA"
              className="w-full bg-black border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:border-amber-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] text-stone-400 mb-1">WhatsApp / Telefone</label>
            <input
              type="text"
              value={consultantPhone}
              onChange={(e) => setConsultantPhone(e.target.value)}
              placeholder="(XX) 9XXXX-XXXX"
              className="w-full bg-black border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:border-amber-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] text-stone-400 mb-1">Motivo da Consulta</label>
            <input
              type="text"
              value={consultationReason}
              onChange={(e) => setConsultationReason(e.target.value)}
              placeholder="Ex: Desmanche de feitiço, caminhos financeiros, amor..."
              className="w-full bg-black border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:border-amber-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] text-stone-400 mb-1">Anotações Gerais do Tata</label>
            <input
              type="text"
              value={generalNotes}
              onChange={(e) => setGeneralNotes(e.target.value)}
              placeholder="Observações reservadas da consulta..."
              className="w-full bg-black border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:border-amber-500 outline-none"
            />
          </div>
        </div>

        {/* ANCESTRAIS DE RAIZ DA COROA DO CONSULENTE (7ª CAÍDA — EDITÁVEIS PELO TATA CASO O ORÁCULO RESPONDA DIFERENTE) */}
        <div className="pt-2 border-t border-zinc-800/80 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase text-amber-300 font-bold flex items-center gap-1.5">
              <Edit3 className="w-3.5 h-3.5 text-amber-400" />
              👑 Ancestrais de Raiz & Coroa do Consulente (7ª Caída — Editável se o Oráculo responder diferente):
            </span>
            {(caida7Entry?.customAncestralExu || caida7Entry?.customAncestralPombagira) && (
              <button
                type="button"
                onClick={() => {
                  updateCaidaStep(7, { customAncestralExu: '', customAncestralPombagira: '' });
                  showToast('Ancestrais de Raiz restaurados para o cálculo automático da 7ª Caída!');
                }}
                className="text-[10px] font-mono text-stone-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
              >
                <RotateCw className="w-3 h-3" />
                <span>Restaurar Automático da 7ª Caída</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-black/80 p-2.5 rounded-xl border border-red-900/50 space-y-1.5">
              <label className="block text-[10px] font-mono uppercase text-red-400 font-bold">
                🎩 Exu Ancestral de Raiz (Atual: {rootExuName})
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                <select
                  value={caida7Entry?.customAncestralExu || rootExuName}
                  onChange={(e) => {
                    updateCaidaStep(7, { customAncestralExu: e.target.value });
                    showToast(`🎩 Exu Ancestral de Raiz atualizado: ${e.target.value || 'Automático'}`);
                  }}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-amber-200 focus:border-red-500 outline-none"
                >
                  <option value="">
                    Automático ({caida7EntitiesInfo?.ancestralEntities.exuAncestral?.name || 'Exu'})
                  </option>
                  {allCatalogExus.map((e) => (
                    <option key={e.id} value={e.name}>
                      🎩 {e.name} ({e.primaryKingdom})
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={caida7Entry?.customAncestralExu ?? ''}
                  onChange={(e) => updateCaidaStep(7, { customAncestralExu: e.target.value })}
                  placeholder="Ou digite o Exu que respondeu..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-stone-200 focus:border-red-500 outline-none"
                />
              </div>
            </div>

            <div className="bg-black/80 p-2.5 rounded-xl border border-purple-900/50 space-y-1.5">
              <label className="block text-[10px] font-mono uppercase text-purple-300 font-bold">
                🌹 Pombagira Ancestral de Raiz (Atual: {rootPombagiraName})
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                <select
                  value={caida7Entry?.customAncestralPombagira || rootPombagiraName}
                  onChange={(e) => {
                    updateCaidaStep(7, { customAncestralPombagira: e.target.value });
                    showToast(`🌹 Pombagira Ancestral de Raiz atualizada: ${e.target.value || 'Automático'}`);
                  }}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-amber-200 focus:border-purple-500 outline-none"
                >
                  <option value="">
                    Automático ({caida7EntitiesInfo?.ancestralEntities.pombagiraAncestral?.name || 'Pombagira'})
                  </option>
                  {allCatalogPombagiras.map((e) => (
                    <option key={e.id} value={e.name}>
                      🌹 {e.name} ({e.primaryKingdom})
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={caida7Entry?.customAncestralPombagira ?? ''}
                  onChange={(e) => updateCaidaStep(7, { customAncestralPombagira: e.target.value })}
                  placeholder="Ou digite a Pombagira que respondeu..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-stone-200 focus:border-purple-500 outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* 3. ÁREA PRINCIPAL: COLUNA ESQUERDA (TABULEIRO + CAÍDA ATIVA) & COLUNA DIREITA (DOSSIÊ SACERDOTAL FIEL ÀS 7 CAÍDAS) */}
      <div className="grid grid-cols-1 gap-6 items-start">
        {/* ================================================================== */}
        {/* COLUNA ESQUERDA (7 COLS): TABULEIRO 2D + AJUSTE + LEITURA DA CAÍDA */}
        {/* ================================================================== */}
        <div className="lg:col-span-7 space-y-6">
          {/* BLOCO A: TABULEIRO DO ORÁCULO INTERATIVO + SELETORES DIRETOS DA CAÍDA */}
          <div className="bg-black p-4 sm:p-6 rounded-3xl border border-zinc-800 shadow-2xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                  Oráculo Interativo • Etapa {activeCaida.stepNumber} de 7
                </span>
                <h3 className="text-lg sm:text-xl font-serif font-bold text-amber-100">
                  {activeCaida.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleRollActiveCaida}
                disabled={isBoardThrowing}
                className="px-4 py-2 bg-gradient-to-r from-red-800 to-amber-700 hover:brightness-110 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer shrink-0 disabled:opacity-50"
              >
                <Dices className="w-4 h-4 text-amber-300" />
                <span>
                  {isBoardThrowing ? 'Lançando...' : `Sortear ${activeCaida.stepNumber}ª Caída`}
                </span>
              </button>
            </div>

            {/* O TABULEIRO INTERATIVO 2D */}
            <QuimbandaBoardGame
              currentCast={activeCastForBoard}
              onCastComplete={handleBoardCastUpdate}
              onUpdateCast={handleBoardCastUpdate}
              isInteractiveMode={true}
              allowManualDirectClick={true}
              stepNumber={activeCaida.stepNumber}
              isThrowing={isBoardThrowing}
              hasSubscription={true}
            />

            {/* 2. BARRA DAS 7 CAÍDAS (logo abaixo do Oráculo Interativo) */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase text-amber-400 font-bold flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-amber-400" />
                  2. As 7 Caídas da Consulta (Clique na Caída para jogar ou ajustar):
                </span>
                <button
                  type="button"
                  onClick={handleRollAll7Caidas}
                  className="px-3.5 py-1.5 bg-gradient-to-r from-red-900 to-amber-800 hover:brightness-110 border border-amber-500/50 text-amber-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                >
                  <Dices className="w-4 h-4 text-amber-300" />
                  <span>Sortear Todas as 7 Caídas de Uma Vez</span>
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {caidas.map((c) => {
                  const isSel = c.stepNumber === activeStep;
                  const isPos = c.maioral === 'positive';
                  return (
                    <button
                      key={c.stepNumber}
                      type="button"
                      onClick={() => setActiveStep(c.stepNumber)}
                      className={`p-3 rounded-2xl border text-left flex flex-col justify-between gap-1 transition-all cursor-pointer ${
                        isSel
                          ? 'bg-amber-950/80 border-amber-400 ring-2 ring-amber-500/40 shadow-lg'
                          : 'bg-black hover:bg-zinc-900 border-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-amber-400">
                          {c.stepNumber}ª CAÍDA
                        </span>
                        <span
                          className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full ${
                            isPos ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400'
                          }`}
                        >
                          {isPos ? '[+]' : '[−]'}
                        </span>
                      </div>
                      <span className="text-xs font-serif font-bold text-stone-100 truncate block">
                        {c.title.split(':')[1]?.trim() || c.title}
                      </span>
                      <span className="text-[10px] text-amber-200/90 font-mono truncate block">
                        {getKingdomShortName(c.rulingKingdomName)} ➔ {getKingdomShortName(c.directionKingdomName)}
                      </span>
                      <span className="text-[9px] text-stone-400 truncate block">
                        {c.chosenEntity || 'Legião do Reino'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SELETORES RÁPIDOS DE MESA (PARA ANOTAR JOGO FÍSICO OU MUDAR EM 1 CLIQUE) */}
            <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800/90 space-y-3.5">
              {/* 1. Reino de Origem */}
              <div>
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className="text-stone-300 font-semibold">
                    1. Búzios Abertos (Reino de Origem):
                  </span>
                  <span className="font-mono text-amber-300 font-bold">
                    {activeCaida.openCowries} Búzio(s) — {activeRulingKingdom.name}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-1.5">
                  {Object.values(oracleKingdoms).map((k) => (
                    <button
                      key={k.number}
                      type="button"
                      onClick={() => updateActiveCaida({ openCowries: k.number })}
                      className={`py-1.5 px-2 rounded-xl text-center border text-[11px] font-mono transition-all cursor-pointer ${
                        activeCaida.openCowries === k.number
                          ? 'bg-amber-500 text-black font-bold border-yellow-400'
                          : 'bg-zinc-900 border-zinc-800 text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {k.number}. {getKingdomShortName(k.name)}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Direção do Tridente Único & Polaridade Geométrica */}
              <div>
                <div className="flex flex-wrap justify-between items-center text-xs mb-1 gap-1">
                  <span className="text-stone-300 font-semibold">
                    2. Tridente Único (Reino Alvo & Polaridade):
                  </span>
                  <span className="font-mono text-purple-300 font-bold">
                    {activeDirectionKingdom.name} •{' '}
                    <span
                      className={
                        activeCaida.polarity === 'pombagira' ? 'text-rose-300' : 'text-red-400'
                      }
                    >
                      {activeCaida.polarity === 'pombagira'
                        ? 'Esquerda e Abaixo — Feminino (Pombagira)'
                        : 'Direita e Acima — Masculino (Exu)'}
                    </span>
                  </span>
                </div>
                <p className="text-[10px] font-mono text-stone-400 mb-1.5">
                  &lt; Esquerda e Abaixo (2 Cruzeiros, 3 Matas, 4 Cemitério) = Feminino • Direita e Acima (1 Encruzilhada, 5 Almas, 6 Lira, 7 Praia) = Masculino &gt;
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-1.5">
                  {Object.values(oracleKingdoms).map((k) => {
                    const kPol = getGeometricPolarity(k.number);
                    return (
                      <button
                        key={k.number}
                        type="button"
                        onClick={() => updateActiveCaida({ tridentDirection: k.number })}
                        className={`py-1.5 px-2 rounded-xl text-center border text-[11px] font-mono transition-all cursor-pointer ${
                          activeCaida.tridentDirection === k.number
                            ? 'bg-purple-600 text-white font-bold border-purple-400'
                            : 'bg-zinc-900 border-zinc-800 text-stone-400 hover:text-stone-200'
                        }`}
                        title={`${k.name} — ${kPol === 'pombagira' ? 'Esquerda e Abaixo (Feminino / Pombagira)' : 'Direita e Acima (Masculino / Exu)'}`}
                      >
                        {k.number}. {getKingdomShortName(k.name)} {kPol === 'pombagira' ? '♀' : '♂'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Búzio Negro, Moeda e Polaridade do Tridente */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-zinc-900">
                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">3. Búzio Negro (Maioral)</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateActiveCaida({ maioral: 'positive' })}
                      className={`py-1.5 px-2 rounded-xl border text-xs font-bold cursor-pointer ${
                        activeCaida.maioral === 'positive'
                          ? 'bg-emerald-950 border-emerald-500 text-emerald-300'
                          : 'bg-zinc-900 border-zinc-800 text-stone-500'
                      }`}
                    >
                      [+] Positivo
                    </button>
                    <button
                      type="button"
                      onClick={() => updateActiveCaida({ maioral: 'negative' })}
                      className={`py-1.5 px-2 rounded-xl border text-xs font-bold cursor-pointer ${
                        activeCaida.maioral === 'negative'
                          ? 'bg-red-950 border-red-500 text-red-300'
                          : 'bg-zinc-900 border-zinc-800 text-stone-500'
                      }`}
                    >
                      [−] Negativo
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">4. Moeda</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateActiveCaida({ coinFace: 'cara' })}
                      className={`py-1.5 px-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                        activeCaida.coinFace === 'cara'
                          ? 'bg-purple-950 border-purple-500 text-purple-300'
                          : 'bg-zinc-900 border-zinc-800 text-stone-500'
                      }`}
                    >
                      Cara (Espiritual)
                    </button>
                    <button
                      type="button"
                      onClick={() => updateActiveCaida({ coinFace: 'coroa' })}
                      className={`py-1.5 px-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                        activeCaida.coinFace === 'coroa'
                          ? 'bg-amber-950 border-amber-500 text-amber-300'
                          : 'bg-zinc-900 border-zinc-800 text-stone-500'
                      }`}
                    >
                      Coroa (Material)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">
                    5. Polaridade do Tridente
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateActiveCaida({ polarity: 'exu' })}
                      className={`py-1.5 px-2 rounded-xl border text-[11px] font-semibold cursor-pointer ${
                        activeCaida.polarity === 'exu'
                          ? 'bg-red-950 border-red-600 text-red-200'
                          : 'bg-zinc-900 border-zinc-800 text-stone-500'
                      }`}
                      title="Direita e Acima — Polaridade Masculina (Exu)"
                    >
                      🎩 Dir./Acima (Exu)
                    </button>
                    <button
                      type="button"
                      onClick={() => updateActiveCaida({ polarity: 'pombagira' })}
                      className={`py-1.5 px-2 rounded-xl border text-[11px] font-semibold cursor-pointer ${
                        activeCaida.polarity === 'pombagira'
                          ? 'bg-rose-950 border-rose-500 text-rose-200'
                          : 'bg-zinc-900 border-zinc-800 text-stone-500'
                      }`}
                      title="Esquerda e Abaixo — Polaridade Feminina (Pombagira)"
                    >
                      🌹 Esq./Abaixo (Pomb.)
                    </button>
                  </div>
                </div>
              </div>

              {/* 6. Edição dos Ancestrais desta Caída (Caso o Oráculo Responda Diferente) + 7. Anotação */}
              <div className="pt-2 border-t border-zinc-900 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-amber-300 font-mono font-bold flex items-center gap-1.5">
                    <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                    6. Ancestrais que Respondem na {activeCaida.stepNumber}ª Caída (Edite se o Oráculo responder diferente):
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {/* Guardião Principal da Caída */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono text-amber-400 uppercase font-bold">
                      Guardião Principal desta Caída:
                    </label>
                    <select
                      value={activeCaida.chosenEntity}
                      onChange={(e) => updateActiveCaida({ chosenEntity: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-amber-300 focus:border-amber-500 outline-none"
                    >
                      <option value="">Automático do Cruzamento...</option>
                      <optgroup label="✦ Guardiões Deste Cruzamento">
                        {activeEntitiesList.map((ent) => (
                          <option key={`cross-${ent.id}`} value={ent.name}>
                            {ent.type === 'exu' ? '🎩 Exu' : '🌹 Pombagira'}: {ent.name}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="🎩 Todos os Exus do Acervo">
                        {allCatalogExus.map((ent) => (
                          <option key={`all-exu-${ent.id}`} value={ent.name}>
                            🎩 {ent.name} ({ent.primaryKingdom})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="🌹 Todas as Pombagiras do Acervo">
                        {allCatalogPombagiras.map((ent) => (
                          <option key={`all-pg-${ent.id}`} value={ent.name}>
                            🌹 {ent.name} ({ent.primaryKingdom})
                          </option>
                        ))}
                      </optgroup>
                    </select>
                    <input
                      type="text"
                      value={activeCaida.chosenEntity || ''}
                      onChange={(e) => updateActiveCaida({ chosenEntity: e.target.value })}
                      placeholder="Ou digite outro nome de Guardião..."
                      className="w-full bg-black border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-200 focus:border-amber-500 outline-none"
                    />
                  </div>

                  {/* Exu Ancestral da Caída */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono text-red-400 uppercase font-bold">
                      🎩 Exu Ancestral na Caída:
                    </label>
                    <select
                      value={
                        activeCaida.customAncestralExu ||
                        activeStepEntitiesInfo.ancestralEntities.exuAncestral?.name ||
                        ''
                      }
                      onChange={(e) => updateActiveCaida({ customAncestralExu: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-red-200 focus:border-red-500 outline-none"
                    >
                      <option value="">
                        Automático ({activeStepEntitiesInfo.ancestralEntities.exuAncestral?.name || 'Exu'})
                      </option>
                      {allCatalogExus.map((ent) => (
                        <option key={ent.id} value={ent.name}>
                          🎩 {ent.name} ({ent.primaryKingdom})
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={activeCaida.customAncestralExu ?? ''}
                      onChange={(e) => updateActiveCaida({ customAncestralExu: e.target.value })}
                      placeholder={`Padrão: ${activeStepEntitiesInfo.ancestralEntities.exuAncestral?.name || 'Exu'}`}
                      className="w-full bg-black border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-200 focus:border-red-500 outline-none"
                    />
                  </div>

                  {/* Pombagira Ancestral da Caída */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono text-purple-300 uppercase font-bold">
                      🌹 Pombagira Ancestral na Caída:
                    </label>
                    <select
                      value={
                        activeCaida.customAncestralPombagira ||
                        activeStepEntitiesInfo.ancestralEntities.pombagiraAncestral?.name ||
                        ''
                      }
                      onChange={(e) =>
                        updateActiveCaida({ customAncestralPombagira: e.target.value })
                      }
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-purple-200 focus:border-purple-500 outline-none"
                    >
                      <option value="">
                        Automático ({activeStepEntitiesInfo.ancestralEntities.pombagiraAncestral?.name || 'Pombagira'})
                      </option>
                      {allCatalogPombagiras.map((ent) => (
                        <option key={ent.id} value={ent.name}>
                          🌹 {ent.name} ({ent.primaryKingdom})
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={activeCaida.customAncestralPombagira ?? ''}
                      onChange={(e) =>
                        updateActiveCaida({ customAncestralPombagira: e.target.value })
                      }
                      placeholder={`Padrão: ${activeStepEntitiesInfo.ancestralEntities.pombagiraAncestral?.name || 'Pombagira'}`}
                      className="w-full bg-black border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-200 focus:border-purple-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">
                    7. Anotação do Tata para a {activeCaida.stepNumber}ª Caída:
                  </label>
                  <input
                    type="text"
                    value={activeCaida.sacerdotalNotes}
                    onChange={(e) => updateActiveCaida({ sacerdotalNotes: e.target.value })}
                    placeholder="Observação específica desta caída..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:border-amber-500 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>



          {/* BLOCO B: LEITURA ORACULAR COMPLETA DA CAÍDA ATIVA (APARECE 1 ÚNICA VEZ, SEM DUPLICAÇÃO) */}
          <TataCaidaFullOracleCard
            cast={activeCastForBoard}
            stepNumber={activeCaida.stepNumber}
            chosenEntityName={activeCaida.chosenEntity}
            customAncestralExu={activeCaida.customAncestralExu}
            customAncestralPombagira={activeCaida.customAncestralPombagira}
            customQuestion={activeCaida.customQuestion}
            onCustomQuestionChange={(q) => updateActiveCaida({ customQuestion: q })}
            onSelectGuardian={(entityName, entity) =>
              handleSelectGuardianForStep(activeCaida.stepNumber, entityName, entity)
            }
            onUpdateAncestralExu={(name) => updateActiveCaida({ customAncestralExu: name })}
            onUpdateAncestralPombagira={(name) =>
              updateActiveCaida({ customAncestralPombagira: name })
            }
          />
        </div>

        {/* ================================================================== */}

        {/* COLUNA DIREITA (5 COLS): DOSSIÊ SACERDOTAL 100% FIEL ÀS 7 CAÍDAS   */}
        {/* ================================================================== */}
        <div className="bg-gradient-to-b from-zinc-950 via-black to-zinc-950 p-5 sm:p-6 rounded-3xl border-2 border-amber-500/60 shadow-2xl space-y-4">
          <div className="border-b border-zinc-800 pb-3 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                Sincronizado com cada Caída da Mesa
              </span>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                <span>Dossiê Sacerdotal da Consulta</span>
              </h3>
            </div>
            <span className="text-xs font-mono bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-full border border-amber-500/40">
              {liveDossier.posCount} [+] / {liveDossier.negCount} [−]
            </span>
          </div>

          {/* SENTENÇA GERAL DO MAIORAL */}
          <div className="p-3 rounded-2xl bg-black border border-zinc-800 space-y-1.5">
            <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden flex">
              <div
                className="bg-emerald-500 h-full transition-all duration-300"
                style={{ width: `${(liveDossier.posCount / 7) * 100}%` }}
              />
              <div
                className="bg-red-500 h-full transition-all duration-300"
                style={{ width: `${(liveDossier.negCount / 7) * 100}%` }}
              />
            </div>
            <p className="text-[11px] text-amber-300 font-serif italic leading-snug">
              {liveDossier.vereditoMaioral}
            </p>
          </div>

          {/* SÍNTESE DA MESA — PONTOS NEGATIVOS → RECEITAS DE CORTE / PONTOS POSITIVOS → RECEITAS DE FIRMEZA */}
          <div className="p-3 rounded-2xl bg-black border border-amber-800/40 space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
              Síntese da Mesa — O que cortar e o que firmar
            </div>
            {liveDossier.synthesis && (
              <p className="text-[11px] text-stone-200 font-serif leading-snug">
                {liveDossier.synthesis.overallVerdictSummary}
              </p>
            )}
            {liveDossier.synthesis && liveDossier.synthesis.priorityOrder.length > 0 && (
              <div className="space-y-1 pt-1 border-t border-zinc-800/60">
                <div className="text-[10px] font-mono uppercase text-amber-300 font-bold">Ordem de Execução (prioridade):</div>
                {liveDossier.synthesis.priorityOrder.map((step) => (
                  <div key={step.step} className="text-[11px] text-stone-300 leading-snug">
                    <strong className="text-amber-400">{step.step}º</strong> {step.title} — {step.instruction}
                  </div>
                ))}
              </div>
            )}
            <div className="grid grid-cols-1 gap-2 pt-1 border-t border-zinc-800/60">
              {liveDossier.all7Prescriptions
                .filter((p) => p.maioral === 'negative')
                .map((p) => (
                  <div key={`neg-${p.caidaNumero}`} className="text-[11px] text-red-200 leading-snug bg-red-950/20 border border-red-900/40 rounded-lg p-2">
                    <strong className="text-red-300">{p.caidaNumero}ª Caída (−) — {p.caidaTitulo.split(':')[1]?.trim() || p.caidaTitulo}:</strong>{' '}
                    corte em {p.localDeEntrega} • ervas: {p.ervasQuentesCorte.join(', ')} • {p.atoLiturgico}
                  </div>
                ))}
              {liveDossier.all7Prescriptions
                .filter((p) => p.maioral === 'positive')
                .map((p) => (
                  <div key={`pos-${p.caidaNumero}`} className="text-[11px] text-emerald-200 leading-snug bg-emerald-950/20 border border-emerald-900/40 rounded-lg p-2">
                    <strong className="text-emerald-300">{p.caidaNumero}ª Caída (+) — {p.caidaTitulo.split(':')[1]?.trim() || p.caidaTitulo}:</strong>{' '}
                    firmar em {p.localDeEntrega} • ervas: {p.ervasMornasFirmeza.join(', ')} • {p.atoLiturgico}
                  </div>
                ))}
            </div>
          </div>

          {/* LISTA DAS 7 CAÍDAS NO DOSSIÊ (CADA CAÍDA MOSTRA EXATAMENTE SEU CRUZAMENTO, GUARDIÃO, LOCAL, PADÊ, ERVAS E CORTE) */}
          <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1 text-xs">
            {liveDossier.all7Prescriptions.map((p) => {
              const entry = caidas.find((c) => c.stepNumber === p.caidaNumero);
              const isSelected = activeStep === p.caidaNumero;
              const isPos = p.maioral === 'positive';
              const ervas = isPos ? p.ervasMornasFirmeza : p.ervasQuentesCorte;

              return (
                <div
                  key={p.caidaNumero}
                  onClick={() => setActiveStep(p.caidaNumero)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-amber-950/40 border-amber-400 ring-1 ring-amber-400/50 shadow-lg'
                      : 'bg-zinc-900/70 hover:bg-zinc-900 border-zinc-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-zinc-800/80 pb-1.5">
                    <span className="font-serif font-bold text-amber-300 text-xs flex items-center gap-1.5">
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                      )}
                      {p.caidaNumero}ª Caída: {p.caidaTitulo.split(':')[1]?.trim() || p.caidaTitulo}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold shrink-0 ${
                        isPos ? 'bg-emerald-950 text-emerald-300' : 'bg-red-950 text-red-300'
                      }`}
                    >
                      {isPos ? '[+] Firmeza' : '[−] Corte'}
                    </span>
                  </div>

                  <div className="text-[11px] text-stone-200 space-y-1 leading-relaxed">
                    {entry?.customQuestion && (
                      <div className="bg-amber-950/40 border border-amber-700/40 rounded-lg px-2 py-1 text-amber-200 font-serif italic">
                        ❓ Pergunta da Caída: "{entry.customQuestion}"
                      </div>
                    )}
                    <div>
                      <strong className="text-amber-400">Cruzamento:</strong> {p.reinoNome} (
                      {entry?.openCowries || 1} Búzios) ➔ {p.directionKingdomName} •{' '}
                      <span className="text-purple-300">
                        Moeda {p.coinFace === 'cara' ? 'Cara (Espiritual)' : 'Coroa (Material)'}
                      </span>
                    </div>
                    <div>
                      <strong className="text-amber-400">Guardião:</strong>{' '}
                      <span className="text-white font-semibold">
                        {p.chosenEntityName || entry?.chosenEntity || 'Legião do Reino'}
                      </span>
                      {p.entityCaidaReading && (
                        <span className="text-amber-200/90 italic block mt-0.5">
                          "{p.entityCaidaReading}"
                        </span>
                      )}
                    </div>
                    <div>
                      <strong className="text-amber-400">Local:</strong> {p.localDeEntrega}
                    </div>
                    <div>
                      <strong className="text-amber-400">Oferenda / Padê:</strong> {p.oferendaPade}
                    </div>
                    {p.complementoDoCruzamento && (
                      <div>
                        <strong className="text-purple-300">Toque do Cruzamento:</strong>{' '}
                        {p.complementoDoCruzamento}
                      </div>
                    )}
                    <div>
                      <strong className="text-emerald-400">Ervas:</strong> {ervas.join(', ')}
                    </div>
                    <div>
                      <strong className="text-amber-400">Dia, Lua & Corte:</strong> {p.diaDaSemana} •{' '}
                      {p.faseDaLua} • <span className="text-red-300">{p.tipoDeSacrificioAnimal}</span>
                    </div>
                    {entry?.sacerdotalNotes && (
                      <div className="text-amber-200 italic pt-1 border-t border-zinc-800/60">
                        🔒 Nota do Tata: {entry.sacerdotalNotes}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* RESUMO GERAL DE ERVAS DA MESA */}
            <div className="p-3 rounded-xl bg-black border border-zinc-800 space-y-1">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold font-mono text-[10px] uppercase">
                <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                <span>Resumo Geral de Ervas das 7 Caídas</span>
              </div>
              {liveDossier.ervasCorte.length > 0 && (
                <div className="text-[11px] text-stone-300">
                  <strong className="text-red-400">Corte / Descarrego:</strong>{' '}
                  {liveDossier.ervasCorte.join(', ')}
                </div>
              )}
              {liveDossier.ervasFirmeza.length > 0 && (
                <div className="text-[11px] text-stone-300">
                  <strong className="text-emerald-400">Firmeza / Atração:</strong>{' '}
                  {liveDossier.ervasFirmeza.join(', ')}
                </div>
              )}
            </div>
          </div>

          {/* BOTÕES DO DOSSIÊ: SALVAR, 1 CÓPIA CLIENTE, 1 CÓPIA TATA, REVISAR E APOIO */}
          <div className="pt-2 border-t border-zinc-800 space-y-2">
            <button
              type="button"
              onClick={handleSaveConsultation}
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:brightness-110 text-black font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4 text-black" />
              <span>Salvar Consulta no Prontuário</span>
            </button>

            <div className="bg-black/80 p-2.5 rounded-2xl border border-zinc-800 space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                  📲 Copiar Relatório Organizado p/ WhatsApp:
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenCopyPreview('client')}
                  className="text-[10px] font-mono text-amber-300 hover:text-white underline cursor-pointer"
                >
                  Ver / Revisar Textos
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyWhatsAppReport(false)}
                  className="py-2.5 px-2.5 bg-emerald-700 hover:bg-emerald-600 border border-emerald-500/50 text-white font-bold text-[11px] rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer shadow-md"
                  title="Cópia limpa, organizada e legível pronta para colar no WhatsApp do Cliente"
                >
                  <span className="flex items-center gap-1.5">
                    <Send className="w-3.5 h-3.5" />
                    <span>1. Copiar p/ Cliente</span>
                  </span>
                  <span className="text-[9px] font-normal text-emerald-100/90">
                    Leitura + Banhos + Firmezas
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyWhatsAppReport(true)}
                  className="py-2.5 px-2.5 bg-zinc-900 hover:bg-zinc-800 border border-amber-500/50 text-amber-300 font-bold text-[11px] rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer shadow-md"
                  title="Prontuário técnico completo de chão, selos, cortes e notas secretas exclusivo para o Tata"
                >
                  <span className="flex items-center gap-1.5">
                    <Copy className="w-3.5 h-3.5 text-amber-400" />
                    <span>2. Copiar p/ Mim (Tata)</span>
                  </span>
                  <span className="text-[9px] font-normal text-stone-400">
                    Ficha de Chão + Selos + Notas
                  </span>
                </button>
              </div>

              {/* EXPORTAÇÃO EM PDF ORGANIZADO E LEGÍVEL */}
              <div className="pt-2 border-t border-zinc-800/80 space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold block px-1">
                  📄 Exportar PDF Oficial (Mais Legível & Organizado):
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleExportPdfReport('client')}
                    className="py-2.5 px-2.5 bg-gradient-to-r from-amber-600 to-yellow-600 hover:brightness-110 text-black font-bold text-[11px] rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer shadow-md"
                    title="Baixar PDF editorial de alta legibilidade para enviar ao Cliente no WhatsApp"
                  >
                    <span className="flex items-center gap-1.5">
                      <Download className="w-3.5 h-3.5 text-black" />
                      <span>📄 PDF p/ Cliente</span>
                    </span>
                    <span className="text-[9px] font-semibold text-black/80">
                      Dossiê das 7 Caídas + Banhos
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleExportPdfReport('tata')}
                    className="py-2.5 px-2.5 bg-zinc-900 hover:bg-zinc-800 border border-amber-500/50 text-amber-200 font-bold text-[11px] rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer shadow-md"
                    title="Baixar PDF técnico com todo o receituário de chão para o Tata"
                  >
                    <span className="flex items-center gap-1.5">
                      <Download className="w-3.5 h-3.5 text-amber-400" />
                      <span>📄 PDF p/ Mim (Tata)</span>
                    </span>
                    <span className="text-[9px] font-normal text-stone-400">
                      Prontuário de Chão em PDF
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRequestSupport}
              disabled={isAiLoading}
              className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-amber-500/50 text-amber-300 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {isAiLoading ? (
                <>
                  <RotateCw className="w-4 h-4 animate-spin text-amber-400" />
                  <span>Montando Parecer de Apoio...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>{aiResultText ? 'Atualizar MAIORAL' : 'Invocar MAIORAL — Cérebro Oracular'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* PARECER DE APOIO SACERDOTAL (SE O TATA CLICAR PARA GERAR) */}
      {aiError && (
        <div className="bg-red-950/50 border border-red-500/60 rounded-2xl p-4 flex items-center justify-between gap-3 text-xs text-red-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{aiError}</span>
          </div>
          <button
            type="button"
            onClick={() => setAiError(null)}
            className="px-3 py-1 bg-black/50 text-red-300 rounded-lg border border-red-800/50 text-[11px] cursor-pointer"
          >
            Fechar
          </button>
        </div>
      )}

      {aiResultText && (
        <div className="bg-zinc-950 p-5 rounded-3xl border border-amber-500/50 shadow-2xl space-y-3">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="text-xs font-mono uppercase text-amber-400 font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Parecer Sacerdotal de Apoio (Aberto para Edição do Tata)
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsEditingAiText(!isEditingAiText)}
                className="text-xs text-amber-300 hover:text-white font-mono flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditingAiText ? 'Concluir Edição' : 'Editar Parecer'}</span>
              </button>
              <button
                type="button"
                onClick={() => setAiResultText('')}
                className="text-xs text-stone-400 hover:text-red-400 font-mono cursor-pointer"
              >
                Fechar ✕
              </button>
            </div>
          </div>

          {isEditingAiText ? (
            <textarea
              rows={10}
              value={aiResultText}
              onChange={(e) => setAiResultText(e.target.value)}
              className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-xs text-stone-200 font-serif leading-relaxed focus:border-amber-500 outline-none"
            />
          ) : (
            <div className="font-serif text-xs md:text-sm text-stone-300 leading-relaxed whitespace-pre-line p-4 bg-black/60 rounded-xl border border-zinc-900">
              {aiResultText}
            </div>
          )}
        </div>
      )}

      {/* SÍNTESE CRUZADA DOS 4 EIXOS DA MESA (SEM REPETIR OS CARDS DAS CAÍDAS) */}
      <TataCrossedTableSynthesis
        completedCasts={allCastsForSynthesis}
        customAncestralExu={rootExuName}
        customAncestralPombagira={rootPombagiraName}
      />

      {/* MODAL DE PRÉ-VISUALIZAÇÃO E EDIÇÃO DAS 2 CÓPIAS (1 CLIENTE / 1 TATA) */}
      <AnimatePresence>
        {copyPreviewModal.isOpen && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[10005] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-950 border-2 border-amber-500/70 rounded-3xl p-5 sm:p-6 max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                    Textos Organizados e Prontos para WhatsApp
                  </span>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
                    1 Cópia para o Cliente • 1 Cópia Completa para o Tata
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCopyPreviewModal((prev) => ({ ...prev, isOpen: false }))}
                  className="p-1.5 rounded-lg hover:bg-zinc-800 text-stone-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Abas de seleção entre Cópia do Cliente e Cópia do Tata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setCopyPreviewModal((prev) => ({ ...prev, activeTab: 'client' }))}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    copyPreviewModal.activeTab === 'client'
                      ? 'bg-emerald-950/70 border-emerald-400 text-emerald-100 shadow-lg'
                      : 'bg-zinc-900/60 border-zinc-800 text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs flex items-center gap-1.5">
                      <Send className="w-4 h-4 text-emerald-400" />
                      1. Cópia para o Cliente (WhatsApp)
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-900/70 text-emerald-200">
                      Limpa & Legível
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-300 mt-1">
                    Sentença da Mesa, Guardiões de Raiz, Leitura das 7 Portas, Banhos, Ervas e Orientações.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setCopyPreviewModal((prev) => ({ ...prev, activeTab: 'tata' }))}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    copyPreviewModal.activeTab === 'tata'
                      ? 'bg-amber-950/70 border-amber-400 text-amber-100 shadow-lg'
                      : 'bg-zinc-900/60 border-zinc-800 text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-amber-400" />
                      2. Cópia para Mim / Tata (Prontuário & Chão)
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-900/70 text-amber-200">
                      Ficha Técnica Total
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-300 mt-1">
                    4 Eixos Cruzados, Códigos, Selos de Pemba, Padês, Cortes Animais, Materiais e Notas Secretas.
                  </p>
                </button>
              </div>

              {/* Área de Texto Editável para não faltar nada */}
              <div className="flex-1 flex flex-col min-h-[340px]">
                <label className="text-[11px] font-mono text-stone-400 mb-1.5 block">
                  {copyPreviewModal.activeTab === 'client'
                    ? '📱 Texto da Cópia do Cliente (você pode ajustar qualquer palavra abaixo antes de copiar):'
                    : '🔒 Texto da Cópia Interna do Tata (você pode ajustar qualquer detalhe abaixo antes de copiar):'}
                </label>
                <textarea
                  value={
                    copyPreviewModal.activeTab === 'client'
                      ? copyPreviewModal.clientText
                      : copyPreviewModal.tataText
                  }
                  onChange={(e) => {
                    const val = e.target.value;
                    setCopyPreviewModal((prev) =>
                      prev.activeTab === 'client'
                        ? { ...prev, clientText: val }
                        : { ...prev, tataText: val }
                    );
                  }}
                  className="flex-1 w-full bg-black border border-zinc-800 focus:border-amber-500 rounded-2xl p-4 text-xs sm:text-sm text-stone-200 font-mono leading-relaxed outline-none resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-800">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(copyPreviewModal.clientText);
                      showToast('📱 Cópia do Cliente copiada para a área de transferência!');
                    }}
                    className="px-3.5 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                    <span>Copiar p/ Cliente</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleExportPdfReport('client', undefined, copyPreviewModal.clientText)
                    }
                    className="px-3.5 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:brightness-110 text-black font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-lg"
                  >
                    <Download className="w-4 h-4 text-black" />
                    <span>📄 Baixar PDF do Cliente</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(copyPreviewModal.tataText);
                      showToast('🔒 Cópia Completa do Tata copiada para a área de transferência!');
                    }}
                    className="px-3.5 py-2.5 bg-zinc-800 hover:bg-zinc-700 border border-amber-500/50 text-amber-300 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-lg"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Copiar p/ Tata</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleExportPdfReport('tata', undefined, copyPreviewModal.tataText)
                    }
                    className="px-3.5 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-amber-500/40 text-amber-200 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-lg"
                  >
                    <Download className="w-4 h-4 text-amber-400" />
                    <span>📄 Baixar PDF do Tata</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setCopyPreviewModal((prev) => ({ ...prev, isOpen: false }))}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-stone-300 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL DE CONSULTAS SALVAS (PRONTUÁRIO DO TATA) */}
      <AnimatePresence>
        {isHistoryDrawerOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[10000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-950 border-2 border-amber-500/60 rounded-3xl p-6 max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-serif font-bold text-white">
                    Consultas Salvas no Prontuário do Tata ({savedConsultations.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsHistoryDrawerOpen(false)}
                  className="p-1 rounded-lg hover:bg-zinc-800 text-stone-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative mb-4">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                <input
                  type="text"
                  value={historySearchQuery}
                  onChange={(e) => setHistorySearchQuery(e.target.value)}
                  placeholder="Buscar consulente pelo nome ou motivo..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs text-stone-200 focus:border-amber-500 outline-none"
                />
              </div>

              <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                {savedConsultations.length === 0 ? (
                  <div className="text-center py-12 text-stone-500 text-xs">
                    Nenhuma consulta salva ainda.
                  </div>
                ) : (
                  savedConsultations
                    .filter(
                      (rec) =>
                        rec.consultantName.toLowerCase().includes(historySearchQuery.toLowerCase()) ||
                        rec.consultationReason.toLowerCase().includes(historySearchQuery.toLowerCase())
                    )
                    .map((rec) => {
                      const pos = rec.caidas?.filter((c) => c.maioral === 'positive').length || 0;
                      const neg = rec.caidas?.filter((c) => c.maioral === 'negative').length || 0;
                      return (
                        <div
                          key={rec.id}
                          onClick={() => handleLoadConsultation(rec)}
                          className="p-4 rounded-2xl bg-zinc-900/80 hover:bg-zinc-900 border border-zinc-800 hover:border-amber-500/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all cursor-pointer"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-bold text-sm text-amber-300">
                                {rec.consultantName}
                              </span>
                              <span className="text-[10px] text-stone-400 font-mono bg-black/60 px-2 py-0.5 rounded border border-zinc-800">
                                {new Date(rec.timestamp).toLocaleDateString('pt-BR')}
                              </span>
                              <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/50">
                                {pos} [+] / {neg} [−]
                              </span>
                            </div>
                            <p className="text-xs text-stone-300 truncate max-w-md">
                              {rec.consultationReason || 'Consulta Ritual das 7 Portas'}
                            </p>
                          </div>

                          <div
                            className="grid grid-cols-2 gap-1.5 w-full sm:flex sm:flex-wrap sm:items-center sm:gap-1.5 sm:w-auto"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => handleExportPdfReport('client', rec)}
                              className="px-2 py-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 hover:brightness-110 text-black text-[10px] sm:text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer shadow-sm"
                              title="Baixar PDF Organizado e Legível para o Cliente"
                            >
                              <Download className="w-3 h-3 text-black shrink-0" />
                              <span>PDF Cliente</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleCopyWhatsAppReport(false, rec)}
                              className="px-2 py-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-emerald-800/80 hover:bg-emerald-700 text-white text-[10px] sm:text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                              title="Copiar Cópia Organizada para o Cliente"
                            >
                              <Send className="w-3 h-3 shrink-0" />
                              <span>Cópia Cliente</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleCopyWhatsAppReport(true, rec)}
                              className="px-2 py-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-amber-500/40 text-amber-300 text-[10px] sm:text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                              title="Copiar Prontuário Completo para o Tata"
                            >
                              <Copy className="w-3 h-3 shrink-0" />
                              <span>Cópia Tata</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleOpenCopyPreview('client', rec)}
                              className="px-2 py-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-black/80 hover:bg-zinc-800 border border-zinc-700 text-stone-300 text-[10px] sm:text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer"
                              title="Visualizar e revisar as 2 cópias desta consulta"
                            >
                              <span>Ver Textos</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleLoadConsultation(rec)}
                              className="px-2 py-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[10px] sm:text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                              title="Carregar esta consulta na mesa"
                            >
                              <span>Abrir</span>
                            </button>

                            <button
                              type="button"
                              onClick={(e) => handleDeleteConsultation(rec.id, e)}
                              className="px-2 py-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-red-950/40 hover:bg-red-900 border border-red-800/40 text-red-200 text-[10px] sm:text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                              title="Excluir consulta"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-red-400 shrink-0" />
                              <span>Deletar</span>
                            </button>
                          </div>
                        </div>
                      );
                    })
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
