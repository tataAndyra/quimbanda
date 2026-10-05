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
} from 'lucide-react';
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
} from '../data/oracle';
import { entities as ancestralEntities } from '../data/entities';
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

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSavedConsultations(parsed);
        }
      }
    } catch (e) {
      console.error('Erro ao ler consultas:', e);
    }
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
      showToast(`✅ Consulta de "${finalConsultantName}" salva com sucesso!`);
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    showToast('Consulta excluída do prontuário.');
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

    const castsForSynth: CastResult[] = targetCaidas.map((c) => ({
      fallNumber: c.stepNumber,
      openCowries: c.openCowries,
      maioral: c.maioral,
      coin: c.coinFace === 'cara' ? 'espiritual' : 'material',
      polarity: c.polarity,
      tridentDirection: c.tridentDirection,
    }));
    const synthesis = generateCrossedTableSynthesis(castsForSynth);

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

    // Identificação dos Guardiões de Raiz (7ª Caída)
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

    // ------------------------------------------------------------------------
    // 1. MONTAGEM DA CÓPIA DO CLIENTE (WHATSAPP LIMPO, ORGANIZADO E COMPLETO)
    // ------------------------------------------------------------------------
    const clientLines: string[] = [
      `🔱 *QUIMBANDA YPYKUÉRA — FAMÍLIA KA'AUNA* 🔱`,
      `🏛️ *Gabinete Sacerdotal • Tata Quimbanda Andyrá*`,
      `━━━━━━━━━━━━━━━━━━━━━━`,
      `👤 *Consulente:* ${targetName}`,
      ...(targetBirth ? [`🎂 *Nascimento:* ${targetBirth}`] : []),
      `📅 *Data da Consulta:* ${targetDate}`,
      `🎯 *Motivo da Consulta:* ${targetReason}`,
      `━━━━━━━━━━━━━━━━━━━━━━`,
      ``,
      `⚖️ *1. SENTENÇA GERAL DA MESA (VEREDITO DO MAIORAL)*`,
      `• *Balanço das 7 Portas:* ${posCount} Positiva(s) [+] • ${negCount} Negativa(s) [−]`,
      `• *Diagnóstico Geral:* ${vereditoMaioral}`,
      `• *Diretriz Sacerdotal:* ${orientacaoMaioral}`,
      ...(synthesis
        ? [
            `• *Síntese da Mesa:* ${synthesis.overallVerdictTitle} — ${synthesis.overallVerdictSummary}`,
          ]
        : []),
      ``,
      `👑 *2. GUARDIÕES ANCESTRAIS DE RAIZ (REVELADOS NA 7ª PORTA)*`,
      `• 🎩 *Exu Ancestral de Raiz:* ${exuRaiz}`,
      `• 🌹 *Pombagira Ancestral de Raiz:* ${pombagiraRaiz}`,
      ``,
      `🎲 *3. LEITURA COMPLETA DAS 7 PORTAS (CAÍDA POR CAÍDA)*`,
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
            entry.chosenEntity,
            entry.customQuestion
          )
        : null;

      const isPos = p.maioral === 'positive';
      const sentLabel = isPos
        ? '✅ POSITIVO [+] (Caminho Aberto / Confirmação)'
        : '⚠️ NEGATIVO [−] (Alerta de Bloqueio / Pede Corte)';
      const moedaLabel =
        p.coinFace === 'cara'
          ? 'Cara (Raiz Espiritual / Oculta)'
          : 'Coroa (Plano Material / Físico)';
      const guardiaoNome = p.chosenEntityName || entry?.chosenEntity || 'Legião do Reino';
      const ervasDaCaida = isPos
        ? p.ervasMornasFirmeza.join(', ')
        : p.ervasQuentesCorte.join(', ');

      clientLines.push(
        `━━━━━━━━━━━━━━━━━━━━━━`,
        `🔥 *${p.caidaNumero}ª PORTA — ${p.caidaTitulo.toUpperCase()}*`,
        ...(entry?.customQuestion ? [`❓ *Pergunta feita nesta Porta:* "${entry.customQuestion}"`] : []),
        ``,
        `📍 *A Queda na Mesa:*`,
        `• *Cruzamento:* ${p.reinoNome} (${entry?.openCowries || 1} Búzios) ➔ ${p.directionKingdomName || p.reinoNome}`,
        `• *Sentença do Maioral:* ${sentLabel}`,
        `• *Esfera da Moeda:* ${moedaLabel}`,
        `• *Guardião que Responde:* *${guardiaoNome}*`,
        ``,
        `📜 *Revelação do Oráculo:*`,
        `${exam?.vereditoDireto || p.diagnosticoResumo}`,
        ...(p.entityCaidaReading ? [`\n🗣️ *Mensagem de ${guardiaoNome}:* "${p.entityCaidaReading}"`] : []),
        ...(exam?.activeGuardian?.oracleVoice && !p.entityCaidaReading
          ? [`\n🗣️ *Voz de ${guardiaoNome}:* "${exam.activeGuardian.oracleVoice}"`]
          : []),
        ``,
        `🌿 *Cuidado Espiritual e Prescrição desta Porta:*`,
        `• *Operação Indicada:* ${isPos ? 'Firmeza e Sustentação de Força (+)' : 'Limpeza, Descarrego e Corte de Demanda (−)'}`,
        `• *Ervas para Banho:* ${ervasDaCaida}`,
        `• *Modo de Uso (Banho e Defumação):* ${p.modoPreparoBanho} | Defumação: ${p.defumacao}`,
        `• *Oferenda / Firmeza no Chão:* ${p.oferendaPade}`,
        `• *Local e Tempo Favorável:* ${p.localDeEntrega} (${p.diaDaSemana} • ${p.faseDaLua})`
      );
    });

    clientLines.push(
      `━━━━━━━━━━━━━━━━━━━━━━`,
      `🌿 *4. RESUMO DE ERVAS E ORDEM DOS CUIDADOS*`,
      ...(ervasCorteList.length > 0
        ? [`• *Ervas de Descarrego / Corte:* ${ervasCorteList.join(', ')}`]
        : []),
      ...(ervasFirmezaList.length > 0
        ? [`• *Ervas de Firmeza / Abertura:* ${ervasFirmezaList.join(', ')}`]
        : [])
    );

    if (synthesis && synthesis.priorityOrder.length > 0) {
      clientLines.push(``, `📋 *Ordem Recomendada de Execução:*`);
      synthesis.priorityOrder.forEach((step) => {
        clientLines.push(`• *${step.title}:* ${step.instruction}`);
      });
    }

    if (targetAiText) {
      clientLines.push(
        `━━━━━━━━━━━━━━━━━━━━━━`,
        `📜 *5. PARECER E ORIENTAÇÃO FINAL DO TATA*`,
        targetAiText
      );
    }

    clientLines.push(
      `━━━━━━━━━━━━━━━━━━━━━━`,
      `*Ngunzo! Laroyê Exu! Mojubá Pombagira!*`,
      `🔱 *Tata Quimbanda Andyrá — Família Ka'auna*`
    );

    // ------------------------------------------------------------------------
    // 2. MONTAGEM DA CÓPIA DO TATA (PRONTUÁRIO TÉCNICO E RECEITUÁRIO DE CHÃO)
    // ------------------------------------------------------------------------
    const caidasDeCorte = targetPrescriptions
      .filter((p) => p.maioral === 'negative')
      .map((p) => `${p.caidaNumero}ª (${p.chosenEntityName || p.reinoNome})`);
    const caidasDeFirmeza = targetPrescriptions
      .filter((p) => p.maioral === 'positive')
      .map((p) => `${p.caidaNumero}ª (${p.chosenEntityName || p.reinoNome})`);

    const tataLines: string[] = [
      `🔒 *PRONTUÁRIO INTERNO DO TATA — QUIMBANDA YPYKUÉRA (KA'AUNA)* 🔒`,
      `==================================================`,
      `📋 *1. FICHA DE CONTROLE DO CONSULENTE*`,
      `• *Consulente:* ${targetName}`,
      `• *Data de Nascimento:* ${targetBirth || 'Não informada'}`,
      `• *Telefone / WhatsApp:* ${targetPhone || 'Não informado'}`,
      `• *Data do Registro:* ${targetDate}`,
      `• *Motivo / Demanda Principal:* ${targetReason}`,
      ...(targetNotes ? [`• 🔒 *Notas Confidenciais Gerais do Tata:* ${targetNotes}`] : []),
      `==================================================`,
      ``,
      `⚖️ *2. DIAGNÓSTICO CRUZADO DOS 4 EIXOS DA MESA (VISÃO DE TATA)*`,
      `• *Balanço do Maioral:* ${posCount} Positivas [+] vs ${negCount} Negativas [−]`,
      `• *Veredito da Mesa:* ${vereditoMaioral}`,
      `• *Caídas que Exigem CORTE [−] (${caidasDeCorte.length}):* ${caidasDeCorte.length > 0 ? caidasDeCorte.join(' | ') : 'Nenhuma'}`,
      `• *Caídas em FIRMEZA [+] (${caidasDeFirmeza.length}):* ${caidasDeFirmeza.length > 0 ? caidasDeFirmeza.join(' | ') : 'Nenhuma'}`,
      `• *Coroa de Raiz (7ª Caída):* 🎩 Exu: *${exuRaiz}* | 🌹 Pombagira: *${pombagiraRaiz}*`,
    ];

    if (synthesis) {
      tataLines.push(
        ``,
        `🔎 *Cruzamento Técnico entre as Portas:*`,
        `1. *${synthesis.headVsDemandDiagnosis.title} [${synthesis.headVsDemandDiagnosis.badge}]:* ${synthesis.headVsDemandDiagnosis.analysis}`,
        `2. *${synthesis.loveAndGoldDiagnosis.title}:* ${synthesis.loveAndGoldDiagnosis.analysis}`,
        `3. *${synthesis.bodyAndHealthDiagnosis.title}:* ${synthesis.bodyAndHealthDiagnosis.analysis}`,
        `4. *${synthesis.ancestralCrownEcho.title}:* ${synthesis.ancestralCrownEcho.analysis}`
      );
    }

    tataLines.push(
      ``,
      `==================================================`,
      `🔱 *3. MAPA TÉCNICO E RECEITUÁRIO DE CHÃO DAS 7 CAÍDAS*`,
      `==================================================`
    );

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

      const isPos = p.maioral === 'positive';
      const sentMaioral = isPos ? 'POSITIVO [+] (Firmeza de Ngunzo)' : 'NEGATIVO [−] (Ebó / Macumba de Corte)';
      const ervasDaCaida = isPos
        ? p.ervasMornasFirmeza.join(', ')
        : p.ervasQuentesCorte.join(', ');
      const exuNaCaida =
        entry?.customAncestralExu ||
        exam?.entitiesInfo?.ancestralEntities?.exuAncestral?.name ||
        'Exu do Cruzamento';
      const pgNaCaida =
        entry?.customAncestralPombagira ||
        exam?.entitiesInfo?.ancestralEntities?.pombagiraAncestral?.name ||
        'Pombagira do Cruzamento';

      tataLines.push(
        `\n--------------------------------------------------`,
        `🔥 *${p.caidaNumero}ª CAÍDA — ${p.caidaTitulo.toUpperCase()} (${entry?.theme || ''})*`,
        ...(entry?.customQuestion ? [`❓ *Pergunta Específica:* "${entry.customQuestion}"`] : []),
        ``,
        `*[A] LEITURA TÉCNICA DA MESA:*`,
        `• *Código Cirúrgico:* ${exam?.stateCode || sentMaioral}`,
        `• *Búzios Abertos (Origem):* ${entry?.openCowries || 1} Búzio(s) — ${p.reinoNome}`,
        `• *Direção do Tridente (Alvo):* Reino ${entry?.tridentDirection || 1} — ${p.directionKingdomName || p.reinoNome} (${entry?.polarity === 'pombagira' ? 'Esquerda/Abaixo — Polo Feminino / Pombagira' : 'Direita/Acima — Polo Masculino / Exu'})`,
        `• *Búzio Negro (Maioral):* ${sentMaioral}`,
        `• *Face da Moeda:* ${p.coinFace === 'cara' ? 'CARA (Raiz Espiritual / Ku-Mpemba)' : 'COROA (Raiz Material / Ku-Nseke)'}`,
        `• *Guardião Principal Fixado:* *${p.chosenEntityName || entry?.chosenEntity || 'Legião do Reino'}*`,
        `• *Par Ancestral na Caída:* 🎩 ${exuNaCaida} | 🌹 ${pgNaCaida}`,
        `• *Selos Gráficos Ypykuéra (Pemba):* Primário: ${exam ? `${exam.ypykueraSeal.name} (${exam.ypykueraSeal.subtitle})` : 'Heptagrama'} | Secundário: ${exam?.secondarySeal?.name || 'Cruzamento'}`,
        `• *Diagnóstico Técnico:* ${exam?.vereditoDireto || p.diagnosticoResumo}`,
        ...(p.entityCaidaReading ? [`• *Leitura Específica do Guardião:* "${p.entityCaidaReading}"`] : []),
        ``,
        `*[B] RECEITUÁRIO DE CHÃO E FEITIÇARIA (USO DO TATA):*`,
        `• *Tipo de Operação:* ${isPos ? 'Firmeza e Alimentação de Ngunzo (+)' : 'Ebó / Macumba de Corte e Reversão (−)'}`,
        `• *Ponto de Força / Local de Arriada:* ${p.localDeEntrega}`,
        `• *Base de Padê e Alquimia no Alguidar:* ${p.oferendaPade}`,
        `• *Toque Específico do Cruzamento:* ${p.complementoDoCruzamento || p.atoLiturgico}`,
        `• *Ato Litúrgico da Caída:* ${p.atoLiturgico}`,
        `• *Materiais / Elementos Concretos:* ${p.exemploDeElementos.join(' | ')}`,
        `• *Ervas de Bate-Folha:* ${ervasDaCaida}`,
        `• *Banho & Defumação de Petum:* ${p.modoPreparoBanho} | Defumação: ${p.defumacao}`,
        `• *Dia da Semana & Fase Lunar:* ${p.diaDaSemana} • ${p.faseDaLua}`,
        `• *Corte Animal / Menga (se exigido na mesa):* ${p.tipoDeSacrificioAnimal}`,
        ...(entry?.sacerdotalNotes ? [`🔒 *NOTA PRIVADA DO TATA (${p.caidaNumero}ª Caída):* ${entry.sacerdotalNotes}`] : [])
      );
    });

    tataLines.push(
      `\n==================================================`,
      `🌿 *4. CHECK-LIST DE TERREIRO (ERVAS E ORDEM DE EXECUÇÃO)*`,
      `• *Todas as Ervas Quentes (Corte / Descarrego):* ${ervasCorteList.length > 0 ? ervasCorteList.join(', ') : 'Nenhuma caída negativa'}`,
      `• *Todas as Ervas Mornas (Firmeza / Atração):* ${ervasFirmezaList.length > 0 ? ervasFirmezaList.join(', ') : 'Nenhuma caída positiva'}`
    );

    if (synthesis && synthesis.priorityOrder.length > 0) {
      tataLines.push(``, `⚡ *Sequência Sacerdotal de Chão:*`);
      synthesis.priorityOrder.forEach((step) => {
        tataLines.push(`${step.step}. *${step.title}:* ${step.instruction}`);
      });
    }

    if (targetAiText) {
      tataLines.push(
        `\n==================================================`,
        `📜 *5. PARECER SACERDOTAL DE APOIO:*`,
        targetAiText
      );
    }

    if (targetNotes) {
      tataLines.push(
        `\n==================================================`,
        `🔒 *6. ANOTAÇÕES SECRETAS GERAIS DO TATA:*`,
        targetNotes
      );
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

  const handleOpenCopyPreview = (initialTab: 'client' | 'tata' = 'client', targetRecord?: TataConsultationRecord) => {
    const { clientText, tataText } = buildOrganizedReports(targetRecord);
    setCopyPreviewModal({
      isOpen: true,
      activeTab: initialTab,
      clientText,
      tataText,
    });
  };

  // Gerar Apoio Sacerdotal (tenta via I.A. e, se offline/sem chave, monta parecer estruturado fiel às 7 Caídas na hora)
  const buildLocalStructuredSupport = () => {
    const synthesis = generateCrossedTableSynthesis(allCastsForSynthesis);
    if (!synthesis) return '';

    const lines: string[] = [
      `1. SENTENÇA GERAL DA MESA (${liveDossier.posCount} Positivas [+] × ${liveDossier.negCount} Negativas [−])`,
      `${synthesis.overallVerdictTitle}: ${synthesis.overallVerdictSummary}`,
      ``,
      `2. CRUZAMENTO DOS 4 EIXOS DAS 7 CAÍDAS`,
      `• ${synthesis.headVsDemandDiagnosis.title} [${synthesis.headVsDemandDiagnosis.badge}]: ${synthesis.headVsDemandDiagnosis.analysis}`,
      `• ${synthesis.loveAndGoldDiagnosis.title}: ${synthesis.loveAndGoldDiagnosis.analysis}`,
      `• ${synthesis.bodyAndHealthDiagnosis.title}: ${synthesis.bodyAndHealthDiagnosis.analysis}`,
      `• ${synthesis.ancestralCrownEcho.title}: ${synthesis.ancestralCrownEcho.analysis}`,
      ``,
      `3. DIAGNÓSTICO E TRABALHO CAÍDA POR CAÍDA`,
    ];

    liveDossier.all7Prescriptions.forEach((p) => {
      const entry = caidas.find((c) => c.stepNumber === p.caidaNumero);
      const insight = getConsolidatedCaidaInsight(
        p.caidaNumero,
        entry?.rulingKingdomKey || p.reinoKey,
        entry?.directionKingdomKey || p.directionKingdomKey || p.reinoKey
      );
      const treatySummary = insight?.crossingTreaty?.summary || p.atoLiturgico;
      const ervas = p.maioral === 'positive' ? p.ervasMornasFirmeza.join(', ') : p.ervasQuentesCorte.join(', ');
      lines.push(
        `• ${p.caidaNumero}ª Caída (${p.caidaTitulo}) — ${p.reinoNome} ➔ ${p.directionKingdomName} [${p.maioral === 'positive' ? 'Positivo +' : 'Negativo −'} | Guardião: ${p.chosenEntityName || 'Legião'}]: ${treatySummary}`,
        `  -> Entrega: ${p.localDeEntrega} | Padê: ${p.oferendaPade} | Ervas: ${ervas} | Dia/Lua: ${p.diaDaSemana} (${p.faseDaLua}).`
      );
      if (entry?.sacerdotalNotes) {
        lines.push(`  -> Nota do Tata: ${entry.sacerdotalNotes}`);
      }
    });

    lines.push(``, `4. ORDEM DE EXECUÇÃO DOS TRABALHOS`);
    synthesis.priorityOrder.forEach((p) => {
      lines.push(`${p.step}. ${p.title}: ${p.instruction}`);
    });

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

      {/* 2. BARRA DAS 7 CAÍDAS DA CONSULTA */}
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
                  {c.rulingKingdomName.split(' ')[0]} ➔ {c.directionKingdomName.split(' ')[0]}
                </span>
                <span className="text-[9px] text-stone-400 truncate block">
                  {c.chosenEntity || 'Legião do Reino'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. ÁREA PRINCIPAL: COLUNA ESQUERDA (TABULEIRO + CAÍDA ATIVA) & COLUNA DIREITA (DOSSIÊ SACERDOTAL FIEL ÀS 7 CAÍDAS) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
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
                      {k.number}. {k.name.split(' ')[0]}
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
                        {k.number}. {k.name.split(' ')[0]} {kPol === 'pombagira' ? '♀' : '♂'}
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
                      Cara (Espírito)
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
                      Coroa (Matéria)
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
        <div className="lg:col-span-5 bg-gradient-to-b from-zinc-950 via-black to-zinc-950 p-5 sm:p-6 rounded-3xl border-2 border-amber-500/60 shadow-2xl space-y-4 sticky top-20">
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
                        Moeda {p.coinFace === 'cara' ? 'Cara (Espírito)' : 'Coroa (Matéria)'}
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
                  <span>{aiResultText ? 'Atualizar Parecer de Apoio' : 'Gerar Parecer de Apoio (Opcional)'}</span>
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
                    className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                    <span>Copiar Cópia do Cliente</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(copyPreviewModal.tataText);
                      showToast('🔒 Cópia Completa do Tata copiada para a área de transferência!');
                    }}
                    className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-lg"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Copiar Cópia do Tata</span>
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
                            className="flex flex-wrap items-center gap-1.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => handleCopyWhatsAppReport(false, rec)}
                              className="px-2.5 py-1.5 rounded-lg bg-emerald-800/80 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                              title="Copiar Cópia Organizada para o Cliente"
                            >
                              <Send className="w-3 h-3" />
                              <span>Cópia Cliente</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleCopyWhatsAppReport(true, rec)}
                              className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-amber-500/40 text-amber-300 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                              title="Copiar Prontuário Completo para o Tata"
                            >
                              <Copy className="w-3 h-3" />
                              <span>Cópia Tata</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleOpenCopyPreview('client', rec)}
                              className="px-2.5 py-1.5 rounded-lg bg-black/80 hover:bg-zinc-800 border border-zinc-700 text-stone-300 text-[11px] font-medium cursor-pointer"
                              title="Visualizar e revisar as 2 cópias desta consulta"
                            >
                              Ver Textos
                            </button>

                            <button
                              type="button"
                              onClick={() => handleLoadConsultation(rec)}
                              className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[11px] font-bold cursor-pointer"
                              title="Carregar esta consulta na mesa"
                            >
                              Abrir
                            </button>

                            <button
                              type="button"
                              onClick={(e) => handleDeleteConsultation(rec.id, e)}
                              className="p-1.5 rounded-lg hover:bg-red-950/60 text-stone-400 hover:text-red-400 transition-colors cursor-pointer"
                              title="Excluir consulta"
                            >
                              <Trash2 className="w-4 h-4" />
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
