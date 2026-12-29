// ============================================================================
// QUIMBANDA YPYKUÉRA — ATENDIMENTO DO TATA & ORÁCULO INTERATIVO
// Tela única, limpa e sem repetições: Ficha do Consulente, Tabuleiro 2D Interativo,
// Leitura Completa de cada Caída, Dossiê Sacerdotal 100% fiel às Caídas e Apoio.
// ============================================================================

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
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
  Compass,
  Leaf,
  Download,
} from 'lucide-react';
import { FlamingSevenStar } from './FlamingSevenStar';
import { exportConsultationPdf } from '../utils/exportConsultationPdf';
import { tokenSessaoAtual } from '../utils/licenseManager';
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
  getOriginKingdom,
  getOriginKingdomNumber,
  getAllClosedCaidaMeaning,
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

function conciseDossierText(text: string, maxLength = 180): string {
  const cleanText = text.replace(/\s+/g, ' ').trim();
  if (cleanText.length <= maxLength) return cleanText;

  const firstSentenceEnd = cleanText.search(/[.!?]\s/);
  if (firstSentenceEnd > 0 && firstSentenceEnd < maxLength) {
    return cleanText.slice(0, firstSentenceEnd + 1);
  }

  return `${cleanText.slice(0, maxLength - 1).trimEnd()}…`;
}

const KINGDOM_COLORS: Record<number, string> = { 1: "#dc2626", 2: "#7e22ce", 3: "#15803d", 4: "#57534e", 5: "#1d4ed8", 6: "#b45309", 7: "#0f766e" };
const KINGDOM_COLORS_LIGHT: Record<number, string> = { 1: "#f87171", 2: "#c084fc", 3: "#4ade80", 4: "#a8a29e", 5: "#60a5fa", 6: "#fbbf24", 7: "#2dd4bf" };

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

  const activeRulingKingdom = getOriginKingdom(activeCaida);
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
          const effectiveDirection = changes.tridentDirection ?? updated.tridentDirection;
          const kObj =
            changes.openCowries === 0
              ? oracleKingdoms[effectiveDirection] || oracleKingdoms[1]
              : oracleKingdoms[changes.openCowries] || oracleKingdoms[1];
          updated.rulingKingdomKey = kObj.id;
          updated.rulingKingdomName = kObj.name;
        }
        if (changes.tridentDirection !== undefined) {
          const kObj = oracleKingdoms[changes.tridentDirection] || oracleKingdoms[1];
          updated.directionKingdomKey = kObj.id;
          updated.directionKingdomName = kObj.name;
          if (updated.openCowries === 0) {
            updated.rulingKingdomKey = kObj.id;
            updated.rulingKingdomName = kObj.name;
          }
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
      const kRuling = getOriginKingdom(cast);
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
      showToast(`${activeCaida.title} sorteada na mesa!`);
    }, 400);
  };

  // Sortear todas as 7 Caídas de uma vez (mesa completa, para estudo)
  const handleRollAll7Caidas = () => {
    setIsBoardThrowing(true);
    setTimeout(() => {
    setCaidas((prev) =>
      prev.map((c) => {
        const cast = generateCast();
        const kRuling = getOriginKingdom(cast);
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
    setIsBoardThrowing(false);
    showToast('Mesa completa sorteada: as 7 Caídas foram lançadas para estudo!');
    }, 450);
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
    const kRuling = getOriginKingdom(newCast);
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
    showToast(`Guardião "${entityName}" fixado na ${stepNum}ª Caída!`);
  };

  // ============================================================================
  // Resumo prático da mesa, sem repetir o tratado completo de cada caída.
  // ============================================================================
  const liveDossier = useMemo(() => {
    const posCount = caidas.filter((c) => c.maioral === 'positive').length;
    const negCount = caidas.filter((c) => c.maioral === 'negative').length;
    const all7Prescriptions = caidas.map((c) => computeUnifiedPrescription(c));
    const caidaSummaries = all7Prescriptions.map((prescription) => {
      const entry = caidas.find((c) => c.stepNumber === prescription.caidaNumero);
      const originKey = normalizeKingdomKey(entry?.rulingKingdomKey || prescription.reinoKey);
      const originCatalog = catalogKingdoms.find((kingdom) => kingdom.id === originKey);
      const caidaData = originCatalog?.oracleCaidas7?.find(
        (caida) => caida.caidaNumber === prescription.caidaNumero
      );
      const getItem = (key: string) =>
        caidaData?.items.find((item) => item.key.toLowerCase().includes(key.toLowerCase()))?.value ||
        '';
      const isPositive = prescription.maioral === 'positive';
      const rawIssue = isPositive
        ? getItem('Positivo') || getItem('Maioral +') || getItem('Vitória')
        : getItem('Negativo') || getItem('Maioral −') || getItem('Maioral -') || getItem('Derrota');
      const closedReading =
        entry?.openCowries === 0
          ? getAllClosedCaidaMeaning(prescription.caidaNumero, prescription.maioral)
          : '';
      const issue = closedReading || rawIssue;
      const advice = getItem('Conselho') || getItem('Como vencer') || getItem('O que pode mudar');
      const rawAction = prescription.atoLiturgico.split(' | Sentença de ')[0].trim();
      const hasGuardianMessage =
        Boolean(prescription.entityCaidaReading) &&
        prescription.entityCaidaReading?.replace(/\s+/g, ' ').trim() !==
          issue.replace(/\s+/g, ' ').trim();
      const herbs = isPositive
        ? prescription.ervasMornasFirmeza
        : prescription.ervasQuentesCorte;

      return {
        prescription,
        entry,
        issue: closedReading
          ? closedReading
          : conciseDossierText(issue || rawAction, isPositive ? 105 : 150),
        advice: conciseDossierText(advice || rawAction, 120),
        action: conciseDossierText(rawAction, 120),
        guardianMessage: hasGuardianMessage
          ? conciseDossierText(prescription.entityCaidaReading || '', 100)
          : '',
        herbs:
          herbs.length > 3
            ? `${herbs.slice(0, 3).join(', ')} + ${herbs.length - 3}`
            : herbs.join(', '),
        day: prescription.diaDaSemana.split('•')[0].trim(),
      };
    });

    return {
      posCount,
      negCount,
      caidaSummaries,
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
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenSessaoAtual()}` },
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
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenSessaoAtual()}` },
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
  // 2) CÓPIA PARA O TATA (resumo prático com pontos de atenção e próximos passos)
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
    // ------------------------------------------------------------------------
    // RELATÓRIO LIMPO DO CLIENTE (molde único): visão geral -> 7 caídas diretas -> prática
    // ------------------------------------------------------------------------
    const AREA_SHORT_CLIENT: Record<number, string> = {
      1: 'Cabeça/Mente',
      2: 'Amor',
      3: 'Dinheiro',
      4: 'Saúde',
      5: 'Demandas/Inimigos',
      6: 'Destino',
      7: 'Ancestralidade',
    };
    const CAIDA_CLIENT_TITLE: Record<number, string> = {
      1: 'Sua Cabeça, Personalidade e Momento Atual',
      2: 'Amor e Relacionamentos',
      3: 'Dinheiro, Trabalho e Vida Material',
      4: 'Saúde e Corpo',
      5: 'Demandas, Inimigos e Vitórias',
      6: 'Destino e Caminhos Futuros',
      7: 'Ancestralidade e Raiz de Coroa',
    };
    const CAIDA_CLIENT_ACTION_FALLBACK: Record<number, string> = {
      1: 'Defina uma prioridade, conclua uma pendência por vez e não pegue problema que não é seu.',
      2: 'Converse com clareza e observe atitudes, não só palavras.',
      3: 'Confira contas e contratos antes de assumir gasto ou acordo novo.',
      4: 'Descanse, cuide da saúde e procure avaliação médica se os sintomas persistirem.',
      5: 'Bico calado: não conte planos nem dinheiro. Observe em silêncio e só aja com certeza.',
      6: 'Escolha um rumo, conclua o que ficou para trás e siga sem olhar para trás.',
      7: 'Honre seus antepassados, mas separe a história deles da sua vida presente.',
    };
    const joinAreaNames = (items: string[]) =>
      items.length === 0
        ? 'nenhuma'
        : items.length === 1
          ? items[0]
          : `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`;
    const openAreaNames = targetCaidas
      .filter((c) => c.maioral === 'positive')
      .map((c) => AREA_SHORT_CLIENT[c.stepNumber] || `${c.stepNumber}ª caída`);
    const lockedAreaNames = targetCaidas
      .filter((c) => c.maioral === 'negative')
      .map((c) => AREA_SHORT_CLIENT[c.stepNumber] || `${c.stepNumber}ª caída`);
    const regraDoMomento = synthesis
      ? `${synthesis.overallVerdictSummary} Comece por aqui: ${synthesis.priorityOrder[0]?.instruction || orientacaoMaioral}`
      : `${vereditoMaioral}. ${orientacaoMaioral}`;

    const clientLines: string[] = [
      `*LEITURA ORACULAR COMPLETA DAS 7 CAÍDAS — QUIMBANDA YPYKUÉRA (FAMÍLIA KA'AUNA)*`,
      `*Família Ka'auna • Tata Quimbanda Andyrá*`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `*Consulente:* ${targetName}`,
      ...(targetBirth ? [`*Data de Nascimento:* ${targetBirth}`] : []),
      `*Data da Consulta:* ${targetDate}`,
      `*Motivo da Consulta:* ${targetReason}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      ``,
      `*VISÃO GERAL DO JOGO*`,
      `• *Resultado:* ${posCount} área(s) aberta(s) (+) e ${negCount} travada(s) (−).`,
      `• *Abertas:* ${joinAreaNames(openAreaNames)}.`,
      `• *Travadas:* ${joinAreaNames(lockedAreaNames)}.`,
      `• *Guardiões Ancestrais de Raiz (7ª Caída):* ${exuRaiz} e ${pombagiraRaiz}.`,
      `• *Regra do momento:* ${regraDoMomento}`,
      ``,
      `*AS 7 CAÍDAS — COMPLETO E DIRETO*`,
    ];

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
            entry.chosenEntity
          )
        : null;

      const originNumber = entry
        ? getOriginKingdomNumber({ openCowries: entry.openCowries, tridentDirection: entry.tridentDirection })
        : 1;
      const originKey = normalizeKingdomKey(oracleKingdoms[originNumber]?.id || p.reinoKey);
      const targetKey = normalizeKingdomKey(entry?.directionKingdomKey || p.directionKingdomKey || p.reinoKey);
      const originCatalog = catalogKingdoms.find((k) => k.id === originKey);
      const targetCatalog = catalogKingdoms.find((k) => k.id === targetKey);
      const kingdomCaida = originCatalog?.oracleCaidas7?.find((c) => c.caidaNumber === p.caidaNumero);
      const targetKingdomCaida = targetCatalog?.oracleCaidas7?.find((c) => c.caidaNumber === p.caidaNumero);
      const comb = getKingdomCombinationByKeys(originKey, targetKey);

      const isPos = p.maioral === 'positive';
      const isCara = p.coinFace === 'cara';
      const guardiaoNome = p.chosenEntityName || entry?.chosenEntity || 'Legião do Reino';
      const guardiaoEnt = ancestralEntities.find(
        (e) => e.name.toLowerCase() === guardiaoNome.toLowerCase()
      );
      const guardiaoLabel =
        guardiaoEnt?.type === 'pombagira' ? 'Guardiã' : 'Guardião';

      const getItemVal = (caidaObj: typeof kingdomCaida, keyMatch: string) =>
        caidaObj?.items?.find((it) => it.key.toLowerCase().includes(keyMatch.toLowerCase()))?.value || '';

      const nucleoVal = getItemVal(kingdomCaida, 'Núcleo');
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
      const conselhoVal =
        getItemVal(kingdomCaida, 'Conselho') ||
        getItemVal(kingdomCaida, 'Como vencer') ||
        getItemVal(kingdomCaida, 'O que pode mudar');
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

      const todosFechados = entry?.openCowries === 0;
      const closedReading = todosFechados
        ? getAllClosedCaidaMeaning(p.caidaNumero, p.maioral)
        : '';
      const acontecendo = (
        todosFechados
          ? [closedReading, isCara ? caraVal : coroaVal]
          : [nucleoVal, isPos ? posVal : negVal, isCara ? caraVal : coroaVal, crossingSectorDetail]
      )
        .filter(Boolean)
        .filter((v, i, a) => a.indexOf(v) === i)
        .join(' ')
        .trim();
      let oQueFazer =
        conselhoVal ||
        targetConselhoVal ||
        exam?.diretrizPraticaConsulente ||
        CAIDA_CLIENT_ACTION_FALLBACK[p.caidaNumero] ||
        '';
      if (p.caidaNumero === 5 && !isPos && !oQueFazer.toLowerCase().startsWith('bico calado')) {
        oQueFazer = `Bico calado: não conte planos nem dinheiro. ${oQueFazer}`;
      }

      const reinosTexto =
        todosFechados
          ? `Todos os búzios fechados → ${getKingdomShortName(p.directionKingdomName || '')}`
          : `${getKingdomShortName(p.reinoNome)} → ${getKingdomShortName(p.directionKingdomName || p.reinoNome)}`;

      clientLines.push(
        ``,
        `*${p.caidaNumero}ª Caída — ${CAIDA_CLIENT_TITLE[p.caidaNumero] || p.caidaTitulo}*`,
        `• *Reinos e sentença:* ${reinosTexto} • ${isPos ? 'Positiva [+]' : 'Negativa [−]'} • ${isCara ? 'Espiritual (Cara)' : 'Material (Coroa)'}`,
        p.caidaNumero === 7
          ? `• *Guardiões de raiz:* ${exuRaiz} e ${pombagiraRaiz}`
          : `• *${guardiaoLabel} desta caída:* ${guardiaoNome}`,
        ...(acontecendo ? [`• *O que está acontecendo:* ${acontecendo}`] : []),
        ...(oQueFazer ? [`• *O que fazer:* ${oQueFazer}`] : []),
        ...(entry?.sacerdotalNotes ? [`• *Observação do Tata:* ${entry.sacerdotalNotes}`] : [])
      );
    });

    const c7PrescClient = targetPrescriptions.find((x) => x.caidaNumero === 7);
    const diaFirmezaClient =
      c7PrescClient?.diaDaSemana?.split('•')[0]?.replace(/\s*\([^)]*\)/g, '')?.trim() || '';
    const saudacaoQuando = diaFirmezaClient
      ? `Toda ${diaFirmezaClient.toLowerCase()} (ou antes de sair de casa)`
      : 'Toda semana, no dia de firmeza deles (ou antes de sair de casa)';
    const ervasLimpezaClient = ervasCorteList.length > 0 ? ervasCorteList.slice(0, 6) : ['Arruda', 'Guiné', 'Aroeira'];
    const ervasAberturaClient =
      ervasFirmezaList.length > 0 ? ervasFirmezaList.slice(0, 6) : ['Alecrim', 'Manjericão-Roxo', 'Abre-Caminho', 'Canela'];

    clientLines.push(
      ``,
      `*O QUE FAZER NA PRÁTICA*`,
      ``,
      `*1. Conexão e Postura no Dia a Dia*`,
      `• *Saudação:* ${saudacaoQuando}, peça proteção e abertura em voz firme ou em pensamento para ${exuRaiz} e ${pombagiraRaiz}: "Laroyê ${exuRaiz}! Mojubá ${pombagiraRaiz}!"`,
      `• *Em casa:* Num canto limpo e reservado (evitando o banheiro), mantenha 1 copo com água limpa, 1 taça com a bebida deles (${exuRaiz}: ${exuRaizObj?.beverage || 'cachaça'}; ${pombagiraRaiz}: ${pombagiraRaizObj?.beverage || 'vinho ou licor'}) e 1 vela branca, vermelha ou preta em pires seguro. Converse com respeito e sem medo.`,
      `• *Lei do segredo:* Não fale sobre ganhos, projetos, vida amorosa nem cuidados espirituais para ninguém.`,
      `• *Ao voltar:* Depois de lugares pesados (hospitais, velórios, brigas), tire os sapatos na entrada e tome banho antes de deitar.`,
      ``,
      `*2. Banhos em Casa (uso exclusivamente externo, do pescoço para baixo)*`,
      `*PASSO 1 — Limpeza (fazer primeiro, à noite, 1 a 3 noites seguidas)*`,
      `• *Ervas:* escolha 3 entre ${ervasLimpezaClient.join(', ')}.`,
      `• *Preparo:* Ferva 1,5 L de água, desligue, abafe 15 min com as ervas escolhidas, coe bem e jogue do pescoço para baixo após o banho normal. Nunca jogue na cabeça.`,
      `• *Cuidado:* Urtiga, aroeira e pinhão-roxo são fortes: use pouco, bem diluído e coado; se tiver pele sensível ou estiver gestante, não use — escolha outras da lista e teste um pouco no antebraço antes.`,
      `*PASSO 2 — Abertura (fazer no dia seguinte)*`,
      `• *Ervas:* escolha 3 entre ${ervasAberturaClient.join(', ')}.`,
      `• *Preparo:* Mesmo preparo (1,5 L, abafar 15 min, coar), do pescoço para baixo, mentalizando caminhos abertos.`,
      ``,
      `*3. Defumação Simples da Casa*`,
      `• *Limpeza:* Pó de café, casca de alho seca e arruda seca (ou mirra) na brasa, do fundo da casa para a porta da rua.`,
      `• *Abertura:* Canela em pau, cravo-da-índia, louro e alecrim (ou alfazema) na brasa, da porta de entrada para dentro.`,
      ``,
      `*4. No Terreiro (com o Tata Quimbanda Andyrá)*`,
      ...(portasDeCorte.length > 0
        ? [
            `As áreas travadas pedem trabalho de limpeza e desbloqueio no chão, com o Tata:`,
            ...portasDeCorte.map(
              (p) =>
                `• *${p.caidaNumero}ª Caída (${AREA_SHORT_CLIENT[p.caidaNumero] || p.caidaTitulo} — ${p.chosenEntityName || 'Guardião da Porta'}):* limpeza e desbloqueio no chão, com o Tata.`
            ),
          ]
        : [`• Nenhuma caída negativa: nenhum trabalho de limpeza indicado agora, só firmeza de confirmação.`]),
      ``,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `*Ngunzo! Laroyê Exu! Mojubá Pombagira!*`,
      `*Tata Quimbanda Andyrá — Quimbanda Ypykuéra (Família Ka'auna)*`
    );

    // ------------------------------------------------------------------------
    const tataLines: string[] = [
      `RESUMO PRÁTICO DO TATA — ${targetName}`,
      `Data: ${targetDate} · Motivo: ${targetReason}`,
      ...(targetBirth ? [`Nascimento: ${targetBirth}`] : []),
      ...(targetPhone ? [`Contato: ${targetPhone}`] : []),
      ...(targetNotes ? [`Nota do Tata: ${targetNotes}`] : []),
      `Raiz: Exu ${exuRaiz} · Pombagira ${pombagiraRaiz}`,
      `Mesa: ${negCount} pontos de atenção · ${posCount} pontos de sustentação`,
      '',
      'PONTOS DE ATENÇÃO',
    ];

    const attentionItems = targetPrescriptions.filter((p) => p.maioral === 'negative');
    if (attentionItems.length === 0) tataLines.push('Nenhuma caída saiu em alerta.');
    attentionItems.forEach((p) => {
      const entry = targetCaidas.find((c) => c.stepNumber === p.caidaNumero);
      const originKey = normalizeKingdomKey(entry?.rulingKingdomKey || p.reinoKey);
      const originCatalog = catalogKingdoms.find((kingdom) => kingdom.id === originKey);
      const caidaData = originCatalog?.oracleCaidas7?.find((caida) => caida.caidaNumber === p.caidaNumero);
      const getItem = (key: string) =>
        caidaData?.items.find((item) => item.key.toLowerCase().includes(key.toLowerCase()))?.value || '';
      const rawIssue = getItem('Negativo') || getItem('Maioral −') || getItem('Maioral -') || getItem('Derrota');
      const closedReading =
        entry?.openCowries === 0
          ? getAllClosedCaidaMeaning(p.caidaNumero, p.maioral)
          : '';
      const issue = closedReading || rawIssue;
      const advice = getItem('Conselho') || getItem('Como vencer') || getItem('O que pode mudar');
      const entityMessage =
        p.entityCaidaReading?.replace(/\s+/g, ' ').trim() !== issue.replace(/\s+/g, ' ').trim()
          ? p.entityCaidaReading
          : '';
      const herbs = p.ervasQuentesCorte;
      const herbSummary = herbs.length > 3 ? `${herbs.slice(0, 3).join(', ')} + ${herbs.length - 3}` : herbs.join(', ');

      tataLines.push(
        '',
        `${p.caidaNumero}ª · ${p.caidaTitulo.split(':')[1]?.trim() || p.caidaTitulo}`,
        `O jogo aponta: ${conciseDossierText(issue || p.atoLiturgico, closedReading ? 260 : 180)}`,
        `Orientação: ${conciseDossierText(advice || p.atoLiturgico)}`,
        `Guardião: ${p.chosenEntityName || entry?.chosenEntity || 'Guardião do Reino'}${entityMessage ? ` — ${conciseDossierText(entityMessage, 130)}` : ''}`,
        `Prática: ${conciseDossierText(p.atoLiturgico.split(' | Sentença de ')[0])} · ${p.diaDaSemana.split('•')[0].trim()} · ${p.faseDaLua}${herbSummary ? ` · Ervas: ${herbSummary}` : ''}`,
        ...(entry?.sacerdotalNotes ? [`Nota do Tata: ${entry.sacerdotalNotes}`] : [])
      );
    });

    const positiveItems = targetPrescriptions.filter((p) => p.maioral === 'positive');
    if (positiveItems.length > 0) {
      tataLines.push('', 'O QUE VALE SUSTENTAR');
      positiveItems.forEach((p) => {
        const entry = targetCaidas.find((c) => c.stepNumber === p.caidaNumero);
        const originKey = normalizeKingdomKey(entry?.rulingKingdomKey || p.reinoKey);
        const caidaData = catalogKingdoms
          .find((kingdom) => kingdom.id === originKey)
          ?.oracleCaidas7?.find((caida) => caida.caidaNumber === p.caidaNumero);
        const rawIssue = caidaData?.items.find((item) => item.key.toLowerCase().includes('positivo'))?.value || '';
        const closedReading =
          entry?.openCowries === 0
            ? getAllClosedCaidaMeaning(p.caidaNumero, p.maioral)
            : '';
        const issue = closedReading || rawIssue;
        tataLines.push(
          `• ${p.caidaNumero}ª · ${p.caidaTitulo.split(':')[1]?.trim() || p.caidaTitulo}: ${conciseDossierText(issue || p.atoLiturgico, closedReading ? 260 : 105)}`
        );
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
        ? 'Cópia Completa do Tata (Prontuário & Chão) copiada!'
        : 'Cópia do Cliente (WhatsApp organizado) copiada!'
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
        ? `PDF da Consulta do Cliente baixado (${savedFile})!`
        : `PDF do Prontuário do Tata baixado (${savedFile})!`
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
    const lines: string[] = [
      `RESUMO PRÁTICO DA CONSULTA — ${consultantName.trim() || 'Consulente'}`,
      `Motivo: ${consultationReason.trim() || 'Consulta geral'}`,
      `Mesa: ${liveDossier.negCount} pontos pedem atenção; ${liveDossier.posCount} têm sustentação.`,
      `Raiz: Exu ${rootExuName} e Pombagira ${rootPombagiraName}.`,
      ...(generalNotes.trim() ? [`Nota do Tata: ${generalNotes.trim()}`] : []),
      '',
      'PONTOS DE ATENÇÃO',
    ];

    const attentionItems = liveDossier.caidaSummaries.filter(
      ({ prescription }) => prescription.maioral === 'negative'
    );
    if (attentionItems.length === 0) lines.push('Nenhuma caída saiu em alerta.');
    attentionItems.forEach(({ prescription, issue, advice, action, guardianMessage, herbs, day }) => {
      lines.push(
        '',
        `${prescription.caidaNumero}ª ${prescription.caidaTitulo.split(':')[1]?.trim() || prescription.caidaTitulo}: ${issue}`,
        `Orientação: ${advice}`,
        `Guardião: ${prescription.chosenEntityName || 'Guardião do Reino'}${guardianMessage ? ` — ${guardianMessage}` : ''}`,
        `Prática: ${action} · ${day} · ${prescription.faseDaLua}${herbs ? ` · Ervas: ${herbs}` : ''}`
      );
    });

    const positiveItems = liveDossier.caidaSummaries.filter(
      ({ prescription }) => prescription.maioral === 'positive'
    );
    if (positiveItems.length > 0) {
      lines.push('', 'O QUE VALE SUSTENTAR');
      positiveItems.forEach(({ prescription, issue }) => {
        lines.push(
          `• ${prescription.caidaNumero}ª ${prescription.caidaTitulo.split(':')[1]?.trim() || prescription.caidaTitulo}: ${conciseDossierText(issue, 105)}`
        );
      });
    }

    return lines.join('\n');
  };

  const handleRequestSupport = async () => {
    setIsAiLoading(true);
    setAiError(null);

    try {
      const res = await fetch('/api/gemini/consultation-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenSessaoAtual()}` },
        body: JSON.stringify({
          consultantName: consultantName.trim() || 'Consulente',
          consultantBirthDate: consultantBirthDate.trim(),
          consultationReason:
            consultationReason.trim() || 'Consulta Geral de Orientação, Corte de Demanda e Abertura de Caminhos',
          caidas: caidas.map((c) => {
            const p = computeUnifiedPrescription(c);
            const originKey = normalizeKingdomKey(c.rulingKingdomKey);
            const caidaData = catalogKingdoms
              .find((kingdom) => kingdom.id === originKey)
              ?.oracleCaidas7?.find((caida) => caida.caidaNumber === c.stepNumber);
            const getItem = (key: string) =>
              caidaData?.items.find((item) => item.key.toLowerCase().includes(key.toLowerCase()))?.value ||
              '';
            const isPositive = c.maioral === 'positive';
            const isClosed = c.openCowries === 0;
            const closedReading = isClosed
              ? getAllClosedCaidaMeaning(c.stepNumber, c.maioral)
              : '';
            const entityName = c.chosenEntity || p.chosenEntityName || '';
            const entityVoice =
              ancestralEntities.find((entity) => entity.name.toLowerCase() === entityName.toLowerCase())
                ?.oracleVoice || '';

            return {
              stepNumber: c.stepNumber,
              title: c.title,
              theme: c.theme,
              openCowries: c.openCowries,
              allCowriesClosed: isClosed,
              rulingKingdomKey: `${c.rulingKingdomName} (${c.rulingKingdomKey})`,
              tridentDirection: c.tridentDirection,
              directionKingdomKey: `${c.directionKingdomName} (${c.directionKingdomKey})`,
              maioral: c.maioral,
              coinFace: c.coinFace,
              polarity: c.polarity,
              chosenEntity: entityName,
              guardianMessage: entityVoice,
              reading: {
                verdict:
                  closedReading ||
                  (isPositive
                    ? getItem('Positivo') || getItem('Maioral +') || getItem('Vitória')
                    : getItem('Negativo') ||
                      getItem('Maioral −') ||
                      getItem('Maioral -') ||
                      getItem('Derrota')),
                coinContext: getItem(c.coinFace === 'cara' ? 'Cara' : 'Coroa'),
                advice: getItem('Conselho') || getItem('Como vencer') || getItem('O que pode mudar'),
                trend: getItem('Previsão') || getItem('Tendência'),
              },
              sacerdotalNotes: c.sacerdotalNotes,
              prescription: {
                action: p.atoLiturgico.split(' | Sentença de ')[0].trim(),
                herbs: c.maioral === 'positive' ? p.ervasMornasFirmeza : p.ervasQuentesCorte,
                dayOfWeek: p.diaDaSemana.split('•')[0].trim(),
                lunarPhase: p.faseDaLua,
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
        showToast('Parecer Sacerdotal montado com base nas 7 Caídas da mesa!');
        return;
      }

      setAiResultText(data.rawText);
      setIsEditingAiText(false);
      showToast('Parecer Sacerdotal gerado com sucesso!');
    } catch {
      const fallbackText = buildLocalStructuredSupport();
      setAiResultText(fallbackText);
      setIsEditingAiText(false);
      showToast('Parecer Sacerdotal montado com base nas 7 Caídas da mesa!');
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
  const kingdomNumByKey = (key?: string) => {
    const k = (key || '').toLowerCase();
    const map: Record<string, number> = { encruzilhada:1, cruzeiro:2, matas:3, cemiterio:4, almas:5, lira:6, praia:7, kalunga_pequena:4, kalunga_grande:7 };
    return map[k] || 0;
  };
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
  const caida7ExuEntitiesInfo = useMemo(() => {
    if (!caida7Entry) return null;
    const r = kingdomNumByKey(caida7Entry.ancestralExuRulingKingdomKey);
    const d = kingdomNumByKey(caida7Entry.ancestralExuDirectionKey);
    if (!r || !d) return caida7EntitiesInfo;
    return getEntitiesForCast({ fallNumber: 7, openCowries: r, maioral: caida7Entry.maioral, coin: caida7Entry.coinFace === 'cara' ? 'espiritual' : 'material', polarity: 'exu', tridentDirection: d });
  }, [caida7Entry, caida7EntitiesInfo]);
  const caida7PombagiraEntitiesInfo = useMemo(() => {
    if (!caida7Entry) return null;
    const r = kingdomNumByKey(caida7Entry.ancestralPombagiraRulingKingdomKey);
    const d = kingdomNumByKey(caida7Entry.ancestralPombagiraDirectionKey);
    if (!r || !d) return caida7EntitiesInfo;
    return getEntitiesForCast({ fallNumber: 7, openCowries: r, maioral: caida7Entry.maioral, coin: caida7Entry.coinFace === 'cara' ? 'espiritual' : 'material', polarity: 'pombagira', tridentDirection: d });
  }, [caida7Entry, caida7EntitiesInfo]);

  const rootExuName =
    caida7Entry?.customAncestralExu?.trim() ||
    caida7ExuEntitiesInfo?.ancestralEntities.exuAncestral?.name ||
    caida7EntitiesInfo?.ancestralEntities.exuAncestral?.name ||
    'Exu de Raiz';
  const rootPombagiraName =
    caida7Entry?.customAncestralPombagira?.trim() ||
    caida7PombagiraEntitiesInfo?.ancestralEntities.pombagiraAncestral?.name ||
    caida7EntitiesInfo?.ancestralEntities.pombagiraAncestral?.name ||
    'Pombagira de Raiz';

  const caida7ExuCrossingLabel =
    (caida7Entry?.ancestralExuRulingKingdomName && caida7Entry?.ancestralExuDirectionKingdomName)
      ? `${caida7Entry.ancestralExuRulingKingdomName} × ${caida7Entry.ancestralExuDirectionKingdomName}`
      : `${caida7ExuEntitiesInfo?.primaryKingdomName || caida7EntitiesInfo?.primaryKingdomName || '—'} × ${caida7ExuEntitiesInfo?.crossedKingdomName || caida7EntitiesInfo?.crossedKingdomName || '—'}`;
  const caida7PombagiraCrossingLabel =
    (caida7Entry?.ancestralPombagiraRulingKingdomName && caida7Entry?.ancestralPombagiraDirectionKingdomName)
      ? `${caida7Entry.ancestralPombagiraRulingKingdomName} × ${caida7Entry.ancestralPombagiraDirectionKingdomName}`
      : `${caida7PombagiraEntitiesInfo?.primaryKingdomName || caida7EntitiesInfo?.primaryKingdomName || '—'} × ${caida7PombagiraEntitiesInfo?.crossedKingdomName || caida7EntitiesInfo?.crossedKingdomName || '—'}`;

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
            <FlamingSevenStar size={16} showBorder={false} className="animate-spin" />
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
              Família Ka'auna • Tata Andyrá
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif text-amber-100 font-bold flex items-center gap-2.5">
            <FlamingSevenStar size={24} showBorder={false} className="shrink-0" />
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
              <span>Gerar & Registro de Senhas</span>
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
            <FlamingSevenStar size={16} showBorder={false} />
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
            <option value="ebos_pendentes">Trabalhos Pendentes</option>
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
              Ancestrais de Raiz & Coroa do Consulente (7ª Caída — Editável se o Oráculo responder diferente):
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
                Exu Ancestral de Raiz (Atual: {rootExuName})
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                <select
                  value={caida7Entry?.customAncestralExu || rootExuName}
                  onChange={(e) => {
                    updateCaidaStep(7, { customAncestralExu: e.target.value });
                    showToast(`Exu Ancestral de Raiz atualizado: ${e.target.value || 'Automático'}`);
                  }}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-amber-200 focus:border-red-500 outline-none"
                >
                  <option value="">
                    Automático ({caida7EntitiesInfo?.ancestralEntities.exuAncestral?.name || 'Exu'})
                  </option>
                  {allCatalogExus.map((e) => (
                    <option key={e.id} value={e.name}>
                      {e.name} ({e.primaryKingdom})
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
                Pombagira Ancestral de Raiz (Atual: {rootPombagiraName})
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                <select
                  value={caida7Entry?.customAncestralPombagira || rootPombagiraName}
                  onChange={(e) => {
                    updateCaidaStep(7, { customAncestralPombagira: e.target.value });
                    showToast(`Pombagira Ancestral de Raiz atualizada: ${e.target.value || 'Automático'}`);
                  }}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-amber-200 focus:border-purple-500 outline-none"
                >
                  <option value="">
                    Automático ({caida7EntitiesInfo?.ancestralEntities.pombagiraAncestral?.name || 'Pombagira'})
                  </option>
                  {allCatalogPombagiras.map((e) => (
                    <option key={e.id} value={e.name}>
                      {e.name} ({e.primaryKingdom})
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
            <div className="bg-black/60 p-2.5 rounded-xl border border-red-900/40 space-y-2">
              <p className="text-[10px] font-mono uppercase text-red-300 font-bold">Cruzamento do Exu Ancestral (1º jogo)</p>
              <div className="grid grid-cols-2 gap-2">
                <select value={caida7Entry?.ancestralExuRulingKingdomKey || ''} onChange={(e)=>{ const k=e.target.value; const name = ({encruzilhada:'Reino das Encruzilhadas',cruzeiro:'Reino dos Cruzeiros',matas:'Reino das Matas',cemiterio:'Reino da Kalunga Pequena (Cemitério)',almas:'Reino das Almas',lira:'Reino da Lira',praia:'Reino da Praia (Kalunga Grande)'} as any)[k]||''; updateCaidaStep(7,{ancestralExuRulingKingdomKey:k, ancestralExuRulingKingdomName:name}); }} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-[11px] text-stone-200 focus:border-red-500 outline-none">
                  <option value="">(usar cruzamento da 7ª)</option>
                  <option value="encruzilhada">1 - Encruzilhadas</option>
                  <option value="cruzeiro">2 - Cruzeiro</option>
                  <option value="matas">3 - Matas</option>
                  <option value="cemiterio">4 - Cemitério</option>
                  <option value="almas">5 - Almas</option>
                  <option value="lira">6 - Lira</option>
                  <option value="praia">7 - Praia/Kalunga Grande</option>
                </select>
                <select value={caida7Entry?.ancestralExuDirectionKey || ''} onChange={(e)=>{ const k=e.target.value; const name = ({encruzilhada:'Reino das Encruzilhadas',cruzeiro:'Reino dos Cruzeiros',matas:'Reino das Matas',cemiterio:'Reino da Kalunga Pequena (Cemitério)',almas:'Reino das Almas',lira:'Reino da Lira',praia:'Reino da Praia (Kalunga Grande)'} as any)[k]||''; updateCaidaStep(7,{ancestralExuDirectionKey:k, ancestralExuDirectionKingdomName:name}); }} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-[11px] text-stone-200 focus:border-red-500 outline-none">
                  <option value="">(direção / cruzamento)</option>
                  <option value="encruzilhada">1 - Encruzilhadas</option>
                  <option value="cruzeiro">2 - Cruzeiro</option>
                  <option value="matas">3 - Matas</option>
                  <option value="cemiterio">4 - Cemitério</option>
                  <option value="almas">5 - Almas</option>
                  <option value="lira">6 - Lira</option>
                  <option value="praia">7 - Praia/Kalunga Grande</option>
                </select>
              </div>
              <p className="text-[10px] text-stone-500">Sugestão pelo cruzamento: <span className="text-red-200 font-semibold">{caida7ExuEntitiesInfo?.ancestralEntities.exuAncestral?.name || '—'}</span></p>
            </div>
            <div className="bg-black/60 p-2.5 rounded-xl border border-purple-900/40 space-y-2">
              <p className="text-[10px] font-mono uppercase text-purple-300 font-bold">Cruzamento da Pombagira Ancestral (2º jogo)</p>
              <div className="grid grid-cols-2 gap-2">
                <select value={caida7Entry?.ancestralPombagiraRulingKingdomKey || ''} onChange={(e)=>{ const k=e.target.value; const name = ({encruzilhada:'Reino das Encruzilhadas',cruzeiro:'Reino dos Cruzeiros',matas:'Reino das Matas',cemiterio:'Reino da Kalunga Pequena (Cemitério)',almas:'Reino das Almas',lira:'Reino da Lira',praia:'Reino da Praia (Kalunga Grande)'} as any)[k]||''; updateCaidaStep(7,{ancestralPombagiraRulingKingdomKey:k, ancestralPombagiraRulingKingdomName:name}); }} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-[11px] text-stone-200 focus:border-purple-500 outline-none">
                  <option value="">(usar cruzamento da 7ª)</option>
                  <option value="encruzilhada">1 - Encruzilhadas</option>
                  <option value="cruzeiro">2 - Cruzeiro</option>
                  <option value="matas">3 - Matas</option>
                  <option value="cemiterio">4 - Cemitério</option>
                  <option value="almas">5 - Almas</option>
                  <option value="lira">6 - Lira</option>
                  <option value="praia">7 - Praia/Kalunga Grande</option>
                </select>
                <select value={caida7Entry?.ancestralPombagiraDirectionKey || ''} onChange={(e)=>{ const k=e.target.value; const name = ({encruzilhada:'Reino das Encruzilhadas',cruzeiro:'Reino dos Cruzeiros',matas:'Reino das Matas',cemiterio:'Reino da Kalunga Pequena (Cemitério)',almas:'Reino das Almas',lira:'Reino da Lira',praia:'Reino da Praia (Kalunga Grande)'} as any)[k]||''; updateCaidaStep(7,{ancestralPombagiraDirectionKey:k, ancestralPombagiraDirectionKingdomName:name}); }} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-[11px] text-stone-200 focus:border-purple-500 outline-none">
                  <option value="">(direção / cruzamento)</option>
                  <option value="encruzilhada">1 - Encruzilhadas</option>
                  <option value="cruzeiro">2 - Cruzeiro</option>
                  <option value="matas">3 - Matas</option>
                  <option value="cemiterio">4 - Cemitério</option>
                  <option value="almas">5 - Almas</option>
                  <option value="lira">6 - Lira</option>
                  <option value="praia">7 - Praia/Kalunga Grande</option>
                </select>
              </div>
              <p className="text-[10px] text-stone-500">Sugestão pelo cruzamento: <span className="text-purple-200 font-semibold">{caida7PombagiraEntitiesInfo?.ancestralEntities.pombagiraAncestral?.name || '—'}</span></p>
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

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleRollAll7Caidas}
                  disabled={isBoardThrowing}
                  className="px-4 py-2 bg-gradient-to-r from-red-800 to-amber-700 hover:brightness-110 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                >
                  <Dices className="w-4 h-4 text-amber-300" />
                  <span>
                    {isBoardThrowing ? 'Lançando...' : 'Sortear as 7 Caídas (mesa completa)'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleRollActiveCaida}
                  disabled={isBoardThrowing}
                  className="px-3 py-2 bg-black hover:bg-zinc-900 text-amber-300 border border-zinc-700 font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                  title="Sorteia e substitui somente a caída selecionada acima"
                >
                  <Dices className="w-4 h-4 text-amber-300" />
                  <span>{`Só a ${activeCaida.stepNumber}ª Caída`}</span>
                </button>
              </div>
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
                <span className="text-[10px] font-mono text-stone-500">
                  O sorteio principal lança a mesa completa; clique numa caída para inspecionar ou ajustar só ela.
                </span>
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
                        {c.openCowries === 0
                          ? `Todos fechados → ${getKingdomShortName(c.directionKingdomName)}`
                          : `${getKingdomShortName(c.rulingKingdomName)} ➔ ${getKingdomShortName(c.directionKingdomName)}`}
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
                  <span className="font-mono font-bold" style={{ color: KINGDOM_COLORS_LIGHT[activeCaida.openCowries] || '#fbbf24' }}>
                    {activeCaida.openCowries === 0
                      ? `0 Búzio(s) — Todos fechados (reino do tridente: ${activeRulingKingdom.name})`
                      : `${activeCaida.openCowries} Búzio(s) — ${activeRulingKingdom.name}`}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-1.5">
                  <button
                    key={0}
                    type="button"
                    onClick={() => updateActiveCaida({ openCowries: 0 })}
                    title="Todos os búzios fechados: a leitura nasce no reino do tridente"
                    className={`py-1.5 px-2 rounded-xl text-center border text-[11px] font-mono transition-all cursor-pointer ${
                      activeCaida.openCowries === 0
                        ? 'bg-amber-950/80 border-amber-400 text-amber-200 font-bold shadow-lg'
                        : 'bg-zinc-900 border-zinc-800 hover:text-stone-200'
                    }`}
                  >
                    0. Todos fechados
                  </button>
                  {Object.values(oracleKingdoms).map((k) => (
                    <button
                      key={k.number}
                      type="button"
                      onClick={() => updateActiveCaida({ openCowries: k.number })}
                      style={{ "--kcor": KINGDOM_COLORS[k.number], "--kcorl": KINGDOM_COLORS_LIGHT[k.number] } as React.CSSProperties}
                      className={`kbtn py-1.5 px-2 rounded-xl text-center border text-[11px] font-mono transition-all cursor-pointer ${
                        activeCaida.openCowries === k.number
                          ? 'sel font-bold'
                          : 'bg-zinc-900 border-zinc-800 hover:text-stone-200'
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
                  <span className="font-mono font-bold" style={{ color: KINGDOM_COLORS_LIGHT[activeDirectionKingdom.number] }}>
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
                      style={{ "--kcor": KINGDOM_COLORS[k.number], "--kcorl": KINGDOM_COLORS_LIGHT[k.number] } as React.CSSProperties}
                        className={`kbtn py-1.5 px-2 rounded-xl text-center border text-[11px] font-mono transition-all cursor-pointer ${
                          activeCaida.tridentDirection === k.number
                            ? 'sel font-bold'
                            : 'bg-zinc-900 border-zinc-800 hover:text-stone-200'
                        }`}
                        title={`${k.name} — ${kPol === 'pombagira' ? 'Esquerda e Abaixo (Feminino / Pombagira)' : 'Direita e Acima (Masculino / Exu)'}`}
                      >
                        {k.number}. {getKingdomShortName(k.name)} <span style={{ color: kPol === 'pombagira' ? '#ff8fb0' : '#ff7a3c', fontWeight: 700 }}>{kPol === 'pombagira' ? '♀' : '♂'}</span>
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
                      Dir./Acima (Exu)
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
                      Esq./Abaixo (Pomb.)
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
                      <optgroup label="Guardiões Deste Cruzamento">
                        {activeEntitiesList.map((ent) => (
                          <option key={`cross-${ent.id}`} value={ent.name}>
                            {ent.type === 'exu' ? 'Exu' : 'Pombagira'}: {ent.name}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Todos os Exus do Acervo">
                        {allCatalogExus.map((ent) => (
                          <option key={`all-exu-${ent.id}`} value={ent.name}>
                            {ent.name} ({ent.primaryKingdom})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Todas as Pombagiras do Acervo">
                        {allCatalogPombagiras.map((ent) => (
                          <option key={`all-pg-${ent.id}`} value={ent.name}>
                            {ent.name} ({ent.primaryKingdom})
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
                      Exu Ancestral na Caída:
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
                          {ent.name} ({ent.primaryKingdom})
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
                      Pombagira Ancestral na Caída:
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
                          {ent.name} ({ent.primaryKingdom})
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
            onSelectGuardian={(entityName, entity) =>
              handleSelectGuardianForStep(activeCaida.stepNumber, entityName, entity)
            }
            onUpdateAncestralExu={(name) => updateActiveCaida({ customAncestralExu: name })}
            onUpdateAncestralPombagira={(name) =>
              updateActiveCaida({ customAncestralPombagira: name })
            }
            step7ExuEntities={caida7ExuEntitiesInfo?.crossingExus}
            step7PombagiraEntities={caida7PombagiraEntitiesInfo?.crossingPombagiras}
            step7ExuCrossingLabel={caida7ExuCrossingLabel}
            step7PombagiraCrossingLabel={caida7PombagiraCrossingLabel}
            step7ExuPrimaryKingdomKey={caida7Entry?.ancestralExuRulingKingdomKey || caida7EntitiesInfo?.primaryKingdomKey}
            step7ExuDirectionKingdomKey={caida7Entry?.ancestralExuDirectionKey || caida7EntitiesInfo?.crossedKingdomKey}
            step7PombagiraPrimaryKingdomKey={caida7Entry?.ancestralPombagiraRulingKingdomKey || caida7EntitiesInfo?.primaryKingdomKey}
            step7PombagiraDirectionKingdomKey={caida7Entry?.ancestralPombagiraDirectionKey || caida7EntitiesInfo?.crossedKingdomKey}
            step7ExuSuggestedName={caida7ExuEntitiesInfo?.ancestralEntities.exuAncestral?.name}
            step7PombagiraSuggestedName={caida7PombagiraEntitiesInfo?.ancestralEntities.pombagiraAncestral?.name}
          />
        </div>

        {/* ================================================================== */}

        {/* RESUMO PRÁTICO DA MESA */}
        {/* ================================================================== */}
        <div className="bg-gradient-to-b from-zinc-950 via-black to-zinc-950 p-5 sm:p-6 rounded-3xl border-2 border-amber-500/60 shadow-2xl space-y-4">
          <div className="border-b border-zinc-800 pb-3 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                Diagnóstico, orientação e próximos passos
              </span>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                <span>Resumo Prático da Mesa</span>
              </h3>
            </div>
            <span className="text-xs font-mono bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-full border border-amber-500/40">
              {liveDossier.posCount} [+] / {liveDossier.negCount} [−]
            </span>
          </div>

          <div className="space-y-3">
            <p className="text-xs text-stone-300">
              {liveDossier.negCount} pontos pedem atenção · {liveDossier.posCount} pontos têm sustentação.
            </p>

            {liveDossier.caidaSummaries.some(({ prescription }) => prescription.maioral === 'negative') ? (
              <section className="space-y-2">
                <h4 className="text-[10px] font-mono uppercase tracking-widest text-red-300 font-bold">
                  O que pede atenção e como agir
                </h4>
                {liveDossier.caidaSummaries
                  .filter(({ prescription }) => prescription.maioral === 'negative')
                  .map(({ prescription, issue, advice, action, guardianMessage, herbs, day }) => (
                    <article
                      key={prescription.caidaNumero}
                      className="rounded-xl border border-red-900/50 bg-red-950/15 p-3 space-y-1.5"
                    >
                      <h5 className="text-xs font-bold text-red-200">
                        {prescription.caidaNumero}ª · {prescription.caidaTitulo.split(':')[1]?.trim() || prescription.caidaTitulo}
                      </h5>
                      <p className="text-[11px] leading-relaxed text-stone-200">
                        <strong className="text-red-300">O jogo aponta:</strong> {issue}
                      </p>
                      <p className="text-[11px] leading-relaxed text-stone-200">
                        <strong className="text-emerald-300">Orientação:</strong> {advice}
                      </p>
                      <p className="text-[11px] leading-relaxed text-stone-200">
                        <strong className="text-amber-300">Guardião:</strong> {prescription.chosenEntityName || 'Guardião do Reino'}
                        {guardianMessage ? ` — ${guardianMessage}` : ''}
                      </p>
                      <p className="text-[11px] leading-relaxed text-stone-300">
                        <strong className="text-purple-300">Prática:</strong> {action} · {day} · {prescription.faseDaLua}
                        {herbs ? ` · Ervas: ${herbs}` : ''}
                      </p>
                    </article>
                  ))}
              </section>
            ) : (
              <p className="rounded-xl border border-emerald-900/50 bg-emerald-950/15 p-3 text-xs text-emerald-200">
                Nenhuma caída saiu em alerta. O foco é sustentar os caminhos abertos.
              </p>
            )}

            {liveDossier.caidaSummaries.some(({ prescription }) => prescription.maioral === 'positive') && (
              <section className="space-y-2">
                <h4 className="text-[10px] font-mono uppercase tracking-widest text-emerald-300 font-bold">
                  O que vale sustentar
                </h4>
                {liveDossier.caidaSummaries
                  .filter(({ prescription }) => prescription.maioral === 'positive')
                  .map(({ prescription, issue }) => (
                    <article
                      key={prescription.caidaNumero}
                      className="rounded-lg border border-emerald-900/40 bg-emerald-950/10 p-2.5 text-[11px] leading-relaxed text-stone-200"
                    >
                      <strong className="text-emerald-200">
                        {prescription.caidaNumero}ª · {prescription.caidaTitulo.split(':')[1]?.trim() || prescription.caidaTitulo}:
                      </strong>{' '}
                      {issue}
                    </article>
                  ))}
              </section>
            )}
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
                  Copiar Relatório Organizado p/ WhatsApp:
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
                  title="Resumo prático da consulta para o Tata"
                >
                  <span className="flex items-center gap-1.5">
                    <Copy className="w-3.5 h-3.5 text-amber-400" />
                    <span>2. Copiar resumo p/ Tata</span>
                  </span>
                  <span className="text-[9px] font-normal text-stone-400">
                    Ficha de Chão + Selos + Notas
                  </span>
                </button>
              </div>

              {/* EXPORTAÇÃO EM PDF ORGANIZADO E LEGÍVEL */}
              <div className="pt-2 border-t border-zinc-800/80 space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold block px-1">
                  Exportar PDF Oficial (Mais Legível & Organizado):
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
                      <span>PDF p/ Cliente</span>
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
                      <span>PDF p/ Mim (Tata)</span>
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
                  <FlamingSevenStar size={16} showBorder={false} />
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
              <FlamingSevenStar size={16} showBorder={false} />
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
                    ? 'Texto da Cópia do Cliente (você pode ajustar qualquer palavra abaixo antes de copiar):'
                    : 'Texto da Cópia Interna do Tata (você pode ajustar qualquer detalhe abaixo antes de copiar):'}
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
                      showToast('Cópia do Cliente copiada para a área de transferência!');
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
                    <span>Baixar PDF do Cliente</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(copyPreviewModal.tataText);
                      showToast('Cópia Completa do Tata copiada para a área de transferência!');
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
                    <span>Baixar PDF do Tata</span>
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
