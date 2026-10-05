import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, RotateCw, Dices, Flame, CheckCircle2, ShieldCheck, Compass, Lock, QrCode, Unlock, History, BookMarked, BookOpen, Save, Filter, Search, ChevronDown, ChevronUp, Star, UserCheck, Copy, Download } from 'lucide-react';
import { exportConsultationPdf } from '../utils/exportConsultationPdf';
import { oracleKingdoms, caidasDefinitions, CastResult, generateCast, getEntitiesForCast, isCoinSpiritual, getKingdomCombinationByKeys, getMacumbaFundamentoForCast, generateCrossedTableSynthesis, normalizeKingdomKey } from '../data/oracle';
import { kingdoms } from '../data/kingdoms';
import { generateCompleteCaidaExamination } from '../data/tataMasterCodex';
import { ORACLE_OPENING_PRAYER } from '../data/history';
import { QuimbandaBoardGame } from './QuimbandaBoardGame';
import { OracleHistoryModal } from './OracleHistoryModal';
import { OracleStudyGuide } from './OracleStudyGuide';
import { TataConsultationStudio } from './TataConsultationStudio';
import { PastReading, AncestralEntity } from '../types';

export interface OracleReadingProps {
  hasSubscription?: boolean;
  isAdmin?: boolean;
  onOpenSubscriptionModal?: () => void;
  onOpenTataStudio?: () => void;
  initialMode?: 'ritual' | 'study' | 'interactive' | 'tata-consultation';
}

export const OracleReading: React.FC<OracleReadingProps> = ({ 
  hasSubscription = false,
  isAdmin = false,
  onOpenSubscriptionModal,
  onOpenTataStudio,
  initialMode
}) => {
  const [completedCaidas, setCompletedCaidas] = useState<CastResult[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(1); // 1 to 7 = step to throw, 8 = complete summary
  const [mode, setMode] = useState<'ritual' | 'study'>(initialMode === 'study' ? 'study' : 'ritual');

  useEffect(() => {
    if (initialMode === 'study') {
      setMode('study');
    } else if ((initialMode === 'interactive' || initialMode === 'tata-consultation') && onOpenTataStudio) {
      onOpenTataStudio();
    } else {
      setMode('ritual');
    }
  }, [initialMode, onOpenTataStudio]);
  const [studyInitialCaida, setStudyInitialCaida] = useState<number>(1);
  const [isThrowing, setIsThrowing] = useState<boolean>(false);
  const [showPaywall, setShowPaywall] = useState<boolean>(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState<boolean>(false);
  const [justSavedNotice, setJustSavedNotice] = useState<boolean>(false);
  const [showOpeningPrayer, setShowOpeningPrayer] = useState<boolean>(false);
  const [entityFilter, setEntityFilter] = useState<'all' | 'exu' | 'pombagira'>('all');
  const [expandedEntityId, setExpandedEntityId] = useState<string | null>(null);
  const [entitySearch, setEntitySearch] = useState<string>('');
  const [chosenEntitiesByStep, setChosenEntitiesByStep] = useState<Record<number, AncestralEntity | null>>({});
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
      const c7Cast = completedCaidas[6] || completedCaidas[completedCaidas.length - 1];
      const c7Ents = c7Cast ? getEntitiesForCast(c7Cast) : null;
      const exuRaizObj = c7Ents?.ancestralEntities.exuAncestral || null;
      const pombagiraRaizObj = c7Ents?.ancestralEntities.pombagiraAncestral || null;
      const exuRaiz = exuRaizObj?.name || 'Exu de Raiz';
      const pombagiraRaiz = pombagiraRaizObj?.name || 'Pombagira de Raiz';

      const clientLines: string[] = [
        `🔱 *LEITURA ORACULAR COMPLETA DAS 7 CAÍDAS — QUIMBANDA YPYKUÉRA (FAMÍLIA KA'AUNA)* 🔱`,
        `🏛️ *Gabinete Sacerdotal • Tata Quimbanda Andyrá*`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `📅 *Data da Consulta:* ${new Date().toLocaleDateString('pt-BR')}`,
        `🎲 *Resultado das 7 Caídas:* ${posCount} Caída(s) com Caminho Aberto [+] • ${negCount} Caída(s) em Alerta / Bloqueio [−]`,
        `👑 *Guardiões Ancestrais de Raiz (7ª Caída):* 🎩 *${exuRaiz}* & 🌹 *${pombagiraRaiz}*`,
        ...(synth ? [`⚖️ *Sentença Geral:* ${synth.overallVerdictTitle} — ${synth.overallVerdictSummary.replace(/macumba de corte/gi, 'intervenção espiritual de corte')}`] : []),
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      ];

      if (synth) {
        clientLines.push(
          ``,
          `*Como as áreas da sua vida estão se influenciando hoje:*`,
          `• *Sua Cabeça × Demandas Externas (1ª e 5ª Caídas):* ${synth.headVsDemandDiagnosis.analysis.replace(/com a macumba da 5ª Caída/gi, 'com trabalho espiritual de corte na 5ª Caída')}`,
          `• *Vida Amorosa × Vida Financeira (2ª e 3ª Caídas):* ${synth.loveAndGoldDiagnosis.analysis}`,
          `• *Saúde do Corpo × Energia Espiritual (4ª e 5ª Caídas):* ${synth.bodyAndHealthDiagnosis.analysis}`,
          `• *Sua Ancestralidade × Seu Destino (7ª e 6ª Caídas):* ${synth.ancestralCrownEcho.analysis}`
        );
      }

      const ervasCorteSet = new Set<string>();
      const ervasFirmezaSet = new Set<string>();

      completedCaidas.forEach((cast, idx) => {
        const def = caidasDefinitions[idx] || caidasDefinitions[0];
        const rKing = oracleKingdoms[cast.openCowries] || oracleKingdoms[7];
        const dKing = oracleKingdoms[cast.tridentDirection] || oracleKingdoms[7];
        const mac = getMacumbaFundamentoForCast({ ...cast, fallNumber: def.id });
        const entInfo = getEntitiesForCast(cast);
        const chosenEnt =
          chosenEntitiesByStep[idx] ||
          chosenEntitiesByStep[def.id] ||
          (cast.polarity === 'exu'
            ? entInfo.ancestralEntities.exuAncestral
            : entInfo.ancestralEntities.pombagiraAncestral);
        const exam = generateCompleteCaidaExamination(
          { ...cast, fallNumber: def.id },
          chosenEnt?.name
        );

        const originKey = normalizeKingdomKey(rKing.id);
        const targetKey = normalizeKingdomKey(dKing.id);
        const originCatalog = kingdoms.find((k) => k.id === originKey);
        const kingdomCaida = originCatalog?.oracleCaidas7?.find((c) => c.caidaNumber === def.id);
        const comb = getKingdomCombinationByKeys(originKey, targetKey);

        const isPos = cast.maioral === 'positive';
        const isSpirit = isCoinSpiritual(cast.coin);
        mac.ervasRecommendadas.forEach((h) => {
          if (isPos) ervasFirmezaSet.add(h);
          else ervasCorteSet.add(h);
        });

        const getItemVal = (keyMatch: string) =>
          kingdomCaida?.items?.find((it) => it.key.toLowerCase().includes(keyMatch.toLowerCase()))?.value || '';

        const nucleoVal = getItemVal('Núcleo');
        const posVal = getItemVal('Positivo') || getItemVal('Maioral +') || getItemVal('Vitória');
        const negVal = getItemVal('Negativo') || getItemVal('Maioral −') || getItemVal('Derrota');
        const caraVal = getItemVal('Cara');
        const coroaVal = getItemVal('Coroa');
        const conselhoVal = getItemVal('Conselho') || getItemVal('Como vencer') || getItemVal('O que pode mudar');
        const previsaoVal = getItemVal('Previsão') || getItemVal('Tendência');
        const inimigoVal = getItemVal('Inimigo');
        const pactoRaizVal = getItemVal('Pacto de Raiz');

        clientLines.push(
          `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
          `🔥 *${def.id}ª CAÍDA — ${def.title.toUpperCase()}*`,
          `📍 *O que saiu no seu jogo nesta caída:*`,
          `• *Reino que Respondeu:* ${rKing.name} (${cast.openCowries} Búzios) caminhando para ${dKing.name}`,
          `• *Resposta do Oráculo:* ${isPos ? '✅ CAMINHO ABERTO / POSITIVO [+]' : '⚠️ EM ALERTA / BLOQUEIO [−]'}`,
          `• *Onde está a raiz da questão:* ${isSpirit ? 'No Campo Espiritual / Invisível (energia, intuição, feitiço ou espiritualidade)' : 'No Campo Material / Concreto (atitudes práticas, convivência, rotina ou decisões)'}`,
          `• *Entidade na Frente desta Caída:* *${chosenEnt?.name || 'Legião do Reino'}*`,
          ``,
          `📜 *O que o Oráculo Vê, Explica e Adverte nesta Área:*`,
          ...(nucleoVal ? [`• *Essência / Personalidade:* ${nucleoVal}`] : []),
          `• *Situação Real (${isPos ? 'Positivo [+]' : 'Em Alerta [−]'}):* ${isPos ? posVal : negVal}`,
          `• *Causa (${isSpirit ? 'Espiritual' : 'Material'}):* ${isSpirit ? caraVal : coroaVal}`,
          ...(inimigoVal ? [`• *Perfil do Inimigo / Oposição:* ${inimigoVal}`] : []),
          ...(pactoRaizVal ? [`• *Pacto de Raiz da Linhagem:* ${pactoRaizVal}`] : []),
          ...(comb ? [`• *Cruzamento dos Caminhos (${comb.title}):* ${comb.summary} (${isPos ? comb.positive : comb.tension})`] : []),
          ...(previsaoVal ? [`• *Previsão / Tendência:* ${previsaoVal}`] : []),
          `• *Conselho Direto para Você:* ${conselhoVal ? `${conselhoVal} ` : ''}${exam.diretrizPraticaConsulente}`,
          ...(chosenEnt?.oracleVoice ? [`• 🗣️ *Recado de ${chosenEnt.name}:* _"${chosenEnt.oracleVoice}"_`] : [])
        );

        if (def.id === 7 && (exuRaizObj || pombagiraRaizObj)) {
          clientLines.push(
            ``,
            `🎩🌹 *O Casal de Entidades da Sua Raiz (Seus Guardiões de Coroa):*`,
            ...(exuRaizObj
              ? [
                  `🎩 *Seu Exu de Raiz: ${exuRaizObj.name}* (${exuRaizObj.meaning}) — ${exuRaizObj.description}`,
                  ...(exuRaizObj.personalityArchetype ? [`• *Na sua personalidade:* ${exuRaizObj.personalityArchetype}`] : []),
                  ...(exuRaizObj.ancestralRootRole ? [`• *Na sua linhagem:* ${exuRaizObj.ancestralRootRole}`] : []),
                  ...(exuRaizObj.oracleVoice ? [`• 🗣️ *Recado de ${exuRaizObj.name}:* _"${exuRaizObj.oracleVoice}"_`] : []),
                ]
              : []),
            ...(pombagiraRaizObj
              ? [
                  `🌹 *Sua Pombagira de Raiz: ${pombagiraRaizObj.name}* (${pombagiraRaizObj.meaning}) — ${pombagiraRaizObj.description}`,
                  ...(pombagiraRaizObj.personalityArchetype ? [`• *Nos seus sentimentos e intuição:* ${pombagiraRaizObj.personalityArchetype}`] : []),
                  ...(pombagiraRaizObj.ancestralRootRole ? [`• *Na sua história:* ${pombagiraRaizObj.ancestralRootRole}`] : []),
                  ...(pombagiraRaizObj.oracleVoice ? [`• 🗣️ *Recado de ${pombagiraRaizObj.name}:* _"${pombagiraRaizObj.oracleVoice}"_`] : []),
                ]
              : [])
          );
        }
      });

      const ervasCorteList = Array.from(ervasCorteSet);
      const ervasFirmezaList = Array.from(ervasFirmezaSet);

      clientLines.push(
        `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `🕯️ *RECOMENDAÇÕES GERAIS, CUIDADOS DIÁRIOS, BANHOS E COMO SE CONECTAR DE VERDADE*`,
        `• *Como Conversar e Firmar Seus Guardiões em Casa:* Toda segunda-feira, após o banho, saúde em voz firme: *"Laroyê ${exuRaiz}! Mojubá ${pombagiraRaiz}!"*. Fale com sinceridade, sem medo e sem palavras decoradas. Exu e Pombagira **são os seus Ancestrais e Guardiões**: se você tem um **local apropriado, limpo e respeitoso dentro de casa** (um espaço reservado ou altar — apenas evitando o banheiro), **pode e deve sim** colocar 1 copo de água, 1 dose da bebida deles e acender 1 vela em pires seguro dentro do seu lar.`,
        `• *Cuidados Diários (Lei do Segredo):* Não conte seus planos financeiros, amorosos nem seus cuidados espirituais para ninguém antes de se realizarem.`,
        `• ⚠️ *Aviso de Cuidado com as Ervas (Urtiga, Aroeira, Pinhão-Roxo, Mamona, Pimenta):* Uso exclusivamente externo (jamais ingerir). Folhas como **Urtiga** possuem pelos urticantes que queimam e coçam a pele, e **Aroeira / Pinhão-Roxo** podem causar alergia em peles sensíveis. Escolha apenas 3 ervas seguras da lista; se usar folha brava/urticante, ferva bem pouca quantidade e coe obrigatoriamente em pano fino ou filtro de papel, ou substitua por outra erva se tiver pele sensível/alergia.`,
        ...(ervasCorteList.length > 0
          ? [
              `• *1º Banho de Limpeza e Descarrego (do pescoço para baixo):* Ferva 1,5L de água, desligue, abafe por 15 min 3 ervas de limpeza (*${ervasCorteList.slice(0, 5).join(', ')}*), coe muito bem em pano fino e jogue do pescoço para baixo após o banho normal à noite para tirar peso e inveja.`,
            ]
          : []),
        ...(ervasFirmezaList.length > 0
          ? [
              `• *2º Banho de Abertura e Atração (do pescoço para baixo):* No dia seguinte à limpeza, prepare 1,5L de água morna com 3 ervas de abertura (*${ervasFirmezaList.slice(0, 5).join(', ')}*), coe e jogue do pescoço para baixo chamando por *${exuRaiz}* e *${pombagiraRaiz}*.`,
            ]
          : []),
        `• *Defumação da Casa:* Para limpar peso, defume dos fundos para a porta da rua com pó de café, casca de alho e arruda. Para chamar dinheiro, paz e amor, defume da porta da rua para dentro com canela, cravo, louro e alecrim.`,
        `• *Trabalhos Espirituais no Terreiro:* Rituais de corte de demanda, desmanche de feitiços e aberturas de caminho no chão são realizados exclusivamente pelo **Tata Quimbanda Andyrá** no Templo.`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `*Ngunzo! Laroyê Exu! Mojubá Pombagira!*`,
        `🔱 *Tata Quimbanda Andyrá — Família Ka'auna*`
      );

      if (exportPdf) {
        exportConsultationPdf(clientLines.join('\n'), {
          consultantName: 'Consulente',
          consultationDate: new Date().toLocaleDateString('pt-BR'),
          consultationReason: 'Consulta Sagrada das 7 Caídas',
          exuRaiz,
          pombagiraRaiz,
          posCount,
          negCount,
          mode: 'client',
        });
        setAdminCopyNotice('📄 PDF do Cliente baixado!');
        setTimeout(() => setAdminCopyNotice(null), 3000);
        return;
      }

      handleAdminCopyText(clientLines.join('\n'), '📱 Cópia do Cliente copiada!');
      return;
    }

    // CÓPIA TÉCNICA DO TATA
    const lines: string[] = [
      `🔒 *PRONTUÁRIO INTERNO DO TATA — QUIMBANDA YPYKUÉRA (KA'AUNA)* 🔒`,
      `==================================================`,
      `• *Data/Hora:* ${new Date().toLocaleString('pt-BR')}`,
      `• *Balanço das Caídas (${completedCaidas.length}/7):* ${posCount} Positivas [+] vs ${negCount} Negativas [−]\n`,
    ];
    completedCaidas.forEach((cast, idx) => {
      const def = caidasDefinitions[idx] || caidasDefinitions[0];
      const rKing = oracleKingdoms[cast.openCowries] || oracleKingdoms[7];
      const dKing = oracleKingdoms[cast.tridentDirection] || oracleKingdoms[7];
      const mac = getMacumbaFundamentoForCast({ ...cast, fallNumber: def.id });
      const entInfo = getEntitiesForCast(cast);
      const chosenEnt =
        chosenEntitiesByStep[idx] ||
        chosenEntitiesByStep[def.id] ||
        (cast.polarity === 'exu'
          ? entInfo.ancestralEntities.exuAncestral
          : entInfo.ancestralEntities.pombagiraAncestral);
      lines.push(
        `==================================================`,
        `🔥 *${def.id}ª CAÍDA: ${def.title.toUpperCase()} (${def.theme})*`,
        `• *Reino de Origem:* ${rKing.name} (${cast.openCowries} búzios) ➔ *Tridente:* ${dKing.name}`,
        `• *Búzio Negro (Maioral):* ${cast.maioral === 'positive' ? 'POSITIVO [+] (Firmeza)' : 'NEGATIVO [−] (Corte / Ebó)'}`,
        `• *Polaridade:* ${cast.polarity === 'exu' ? 'Direita/Acima — Exu' : 'Esquerda/Abaixo — Pombagira'} | *Moeda:* ${isCoinSpiritual(cast.coin) ? 'Cara (Espiritual)' : 'Coroa (Material)'}`,
        `• *Guardião Regente:* ${chosenEnt ? `${chosenEnt.name} (${chosenEnt.primaryKingdom})` : 'Legião do Reino'}`,
        `\n*[RECEITUÁRIO DE CHÃO — ${mac.tipoOperacao}]*`,
        `• *Local de Arriada:* ${mac.localDeEntrega}`,
        `• *Base de Padê / Elementos:* ${mac.padeEAlquimiaMaterial}`,
        `• *Toque do Cruzamento:* ${mac.complementoDoCruzamento}`,
        `• *Ato Litúrgico da Caída:* ${mac.atoLiturgicoDaCaida}`,
        `• *Ervas de Bate-Folha:* ${mac.ervasRecommendadas.join(', ')}`,
        `• *Banho & Defumação:* ${mac.banhoEDefumacao}\n`
      );
    });
    if (synth) {
      lines.push(
        `==================================================`,
        `👑 *${synth.overallVerdictTitle}*`,
        `• *Veredito:* ${synth.overallVerdictSummary}`,
        `1. *${synth.headVsDemandDiagnosis.title}:* ${synth.headVsDemandDiagnosis.analysis}`,
        `2. *${synth.loveAndGoldDiagnosis.title}:* ${synth.loveAndGoldDiagnosis.analysis}`,
        `3. *${synth.bodyAndHealthDiagnosis.title}:* ${synth.bodyAndHealthDiagnosis.analysis}`,
        `4. *${synth.ancestralCrownEcho.title}:* ${synth.ancestralCrownEcho.analysis}`,
        `\n⚡ *Ordem Sacerdotal de Execução:*`
      );
      synth.priorityOrder.forEach((p) => {
        lines.push(`• *${p.title}:* ${p.instruction}`);
      });
    }
    handleAdminCopyText(lines.join('\n'), '🔒 Cópia Completa do Tata copiada!');
  };

  const activeCast = completedCaidas.length > 0 ? completedCaidas[completedCaidas.length - 1] : null;

  // Enforce strict Free Mode locks whenever subscription is inactive
  useEffect(() => {
    if (!hasSubscription) {
      if (mode === 'study') {
        setMode('ritual');
      }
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
      const lastCast = allCasts[allCasts.length - 1];
      const entityResult = getEntitiesForCast(lastCast);
      const newReading: PastReading = {
        id: "reading-" + Date.now(),
        timestamp: new Date().toISOString(),
        question: `Consulta Sagrada das ${allCasts.length} Caídas`,
        totalCaidas: allCasts.length,
        caidasSummary: allCasts.map((c, i) => ({
          step: i + 1,
          title: caidasDefinitions[i]?.title || `Caída ${i + 1}`,
          rulingKingdom: oracleKingdoms[c.openCowries]?.name || "Reino",
          directionKingdom: oracleKingdoms[c.tridentDirection]?.name || "Direção",
          openCowries: c.openCowries,
          maioral: c.maioral
        })),
        ancestralExu: entityResult?.ancestralEntities?.exuAncestral?.name,
        ancestralPombagira: entityResult?.ancestralEntities?.pombagiraAncestral?.name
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
    setCurrentStep(1);
    setMode('ritual');
  };

  const handleUpdateRitualCast = (updated: CastResult) => {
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
    const rulingKingdom = oracleKingdoms[cast.openCowries];
    const directionKingdom = oracleKingdoms[cast.tridentDirection];
    const entityResult = getEntitiesForCast(cast);
    const crossingTreaty = getKingdomCombinationByKeys(entityResult.primaryKingdomKey, entityResult.crossedKingdomKey);
    const isStep7 = definition.id === 7;
    const isPositive = cast.maioral === 'positive';
    const isSpiritual = isCoinSpiritual(cast.coin);

    const exuRegente = entityResult.ancestralEntities.exuAncestral;
    const pombagiraRegente = entityResult.ancestralEntities.pombagiraAncestral;

    // Dynamic guidance according to the specific Caída theme, crossing treaty, and active polarity
    let thematicGuidance = '';
    let actionRecommendation = '';
    let spiritualCounsel = '';

    if (definition.id === 1) {
      // 1ª Caída: Personalidade & Estrutura Psíquica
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
      // 2ª Caída: Vida Amorosa & Sentimental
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
      // 3ª Caída: Vida Material, Trabalho & Finanças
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
      // 4ª Caída: Saúde & Proteção Espiritual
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
      // 5ª Caída: Vitória & Demanda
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
      // 6ª Caída: Destino & Caminhos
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
      // 7ª Caída: Ancestralidade, Mortos (Bakulu) & Raiz de Coroa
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

    const kingdomObj = kingdoms.find(k => k.id === rulingKingdom.id);
    const kingdomCaida = kingdomObj?.oracleCaidas7.find(c => c.caidaNumber === definition.id);

    const primaryInsightTitle = kingdomCaida 
      ? `Tratado da ${definition.title} • Regência: ${rulingKingdom.name}`
      : `Fundamento da ${definition.title} • ${rulingKingdom.name}:`;

    return (
      <motion.div 
        key={idx}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: idx * 0.1 }}
        className="bg-zinc-950/80 border border-zinc-800/80 rounded-2xl p-4 md:p-6 shadow-[0_0_20px_rgba(0,0,0,0.4)] space-y-5"
      >
        {/* Header - Caída Num & Title */}
        <div className="flex flex-wrap md:flex-nowrap items-start md:items-center justify-between border-b border-zinc-800/60 pb-4 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase bg-amber-950 text-amber-300 px-2.5 py-0.5 rounded border border-amber-800/60 font-bold">
                Etapa {definition.id} de 7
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
              <span className="text-amber-500 font-bold font-mono">{cast.openCowries} Abertos ({rulingKingdom.name.split(' ')[0]})</span>
            </div>
            <div className={`px-3 py-1 rounded-full border flex items-center gap-2 ${isPositive ? 'bg-emerald-950/30 border-emerald-900/50' : 'bg-red-950/30 border-red-900/50'}`}>
              {isPositive ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Flame className="w-4 h-4 text-red-500" />}
              <span className={`font-bold font-mono ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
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
          
          {/* Main Kingdom specific insights from Corpus — LOCKED IN FREE PREVIEW */}
          {hasSubscription ? (
            <div className="bg-zinc-900/40 p-4 rounded-xl border border-zinc-800/50 space-y-3">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                  {primaryInsightTitle}
                </h4>
                <button
                  onClick={() => {
                    setStudyInitialCaida(definition.id);
                    setMode('study');
                  }}
                  className="text-[11px] text-amber-400 hover:text-amber-300 font-serif flex items-center gap-1 transition-colors"
                  title="Abrir compêndio didático desta caída"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Ver no Compêndio Completo</span>
                </button>
              </div>
              
              {kingdomCaida && kingdomCaida.items ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                  {kingdomCaida.items.map((item, i) => {
                    let colorClass = "text-stone-300 border-zinc-800";
                    let isCurrentActive = false;

                    if (item.key.includes("Positivo") || item.key.includes("Maioral +") || item.key.includes("Vitória")) {
                      colorClass = isPositive ? "text-emerald-300 border-emerald-500/60 bg-emerald-950/40" : "text-stone-400 border-zinc-800 opacity-60";
                      if (isPositive) isCurrentActive = true;
                    } else if (item.key.includes("Negativo") || item.key.includes("Maioral −") || item.key.includes("Maioral -") || item.key.includes("Derrota")) {
                      colorClass = !isPositive ? "text-red-300 border-red-500/60 bg-red-950/40" : "text-stone-400 border-zinc-800 opacity-60";
                      if (!isPositive) isCurrentActive = true;
                    } else if (item.key.includes("Cara")) {
                      colorClass = isSpiritual ? "text-purple-300 border-purple-500/60 bg-purple-950/40" : "text-stone-400 border-zinc-800 opacity-60";
                      if (isSpiritual) isCurrentActive = true;
                    } else if (item.key.includes("Coroa")) {
                      colorClass = !isSpiritual ? "text-amber-300 border-amber-500/60 bg-amber-950/40" : "text-stone-400 border-zinc-800 opacity-60";
                      if (!isSpiritual) isCurrentActive = true;
                    } else if (item.key.includes("Conselho") || item.key.includes("Como vencer")) {
                      colorClass = "text-sky-300 border-sky-800/60 bg-sky-950/30";
                    } else if (item.key.includes("Núcleo")) {
                      colorClass = "text-stone-100 border-zinc-700 bg-zinc-900/60 md:col-span-2";
                    }

                    return (
                      <div 
                        key={i} 
                        className={`text-xs md:text-sm font-sans p-2.5 rounded-xl border flex flex-col justify-between gap-1 transition-all ${colorClass} ${
                          isCurrentActive ? 'ring-1 ring-amber-500/50 shadow-sm' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="uppercase text-[10px] md:text-[11px] tracking-wider font-bold">{item.key}</span>
                          {isCurrentActive && (
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-500 text-slate-950 font-bold uppercase">
                              Ativo no Lançamento
                            </span>
                          )}
                        </div>
                        <span className="leading-relaxed">{item.value}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm md:text-base text-stone-200 leading-relaxed font-sans">
                  Nenhum registro específico encontrado para esta caída.
                </p>
              )}
            </div>
          ) : null}

          {/* TRATADO DO CRUZAMENTO DE REINOS (ORIGEM × TRIDENTE) — EXCLUSIVO ASSINANTES */}
          {hasSubscription && crossingTreaty && (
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
                <div className={`p-3 rounded-xl border ${isPositive ? 'bg-emerald-950/30 border-emerald-700/50 text-emerald-200' : 'bg-red-950/30 border-red-800/50 text-red-200'}`}>
                  <strong className="font-mono uppercase text-[10px] block mb-1 tracking-wider">
                    {isPositive ? '✦ Polo Luminoso Ativo no Cruzamento:' : '⚠ Tensão & Sombra Ativa no Cruzamento:'}
                  </strong>
                  <span className="leading-relaxed">{isPositive ? crossingTreaty.positive : crossingTreaty.tension}</span>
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

          {/* SÍNTESE DO TEMA DA CAÍDA E ORIENTAÇÕES PRÁTICAS (DISPONÍVEL NA PRÉVIA DE 6 CAÍDAS) */}
          <div className="bg-black/90 p-4 rounded-xl border border-zinc-800/90 space-y-2">
            <span className="text-xs uppercase font-mono text-amber-400 font-bold block">
              {hasSubscription ? `Diagnóstico Oracular do Tema (${definition.theme}):` : `Prévia de Exemplo da Caída (${definition.theme}):`}
            </span>
            <p className="text-xs md:text-sm text-stone-200 font-serif leading-relaxed italic border-l-2 border-amber-500/60 pl-3">
              "{hasSubscription ? thematicGuidance : (isPositive ? `${rulingKingdom.keyPhrase} (${rulingKingdom.essence})` : `${rulingKingdom.keyPhrase} (Búzio Negro do Maioral fechado exigindo cautela e firmeza na esfera ${isSpiritual ? 'espiritual' : 'material'}).`)}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-900 space-y-1">
              <strong className="text-xs uppercase font-mono text-emerald-400 block font-bold">
                Ação Prática no Material:
              </strong>
              <p className="text-xs md:text-sm text-stone-300 leading-relaxed">
                {hasSubscription ? actionRecommendation : (isPositive ? `Avance com estratégia sob a direção do ${directionKingdom.name}.` : `Contenha impulsos e observe os movimentos antes de decidir no eixo do ${directionKingdom.name}.`)}
              </p>
            </div>

            <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-900 space-y-1">
              <strong className="text-xs uppercase font-mono text-red-400 block font-bold">
                Prescrição Espiritual & Firmatura:
              </strong>
              <p className="text-xs md:text-sm text-stone-300 leading-relaxed">
                {hasSubscription ? spiritualCounsel : rulingKingdom.spiritual}
              </p>
            </div>
          </div>

          {/* CHAVE TÉCNICA E REINOS DO TABULEIRO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-black rounded-2xl p-4 border border-zinc-900 space-y-2">
              <h4 className="text-[11px] uppercase tracking-wider text-amber-500 font-mono font-bold">Cruzamento no Tabuleiro</h4>
              <ul className="space-y-1.5 text-xs text-stone-300">
                <li className="flex justify-between items-center border-b border-zinc-900/60 pb-1">
                  <span className="text-stone-400">Reino dos Búzios (Origem):</span>
                  <span className="text-red-400 font-bold">{rulingKingdom.name} ({cast.openCowries})</span>
                </li>
                <li className="flex justify-between items-center border-b border-zinc-900/60 pb-1">
                  <span className="text-stone-400">Tridente Aponta (Alvo):</span>
                  <span className="text-blue-400 font-bold">{directionKingdom.name} (Reino {cast.tridentDirection})</span>
                </li>
              </ul>
            </div>

            <div className="bg-black rounded-2xl p-4 border border-zinc-900 space-y-1 flex flex-col justify-between">
              <h4 className="text-[11px] uppercase tracking-wider text-amber-500 font-mono font-bold">Chave de Fundamento</h4>
              <div className="my-auto">
                <p className="text-base font-serif text-amber-300 font-bold">
                  {rulingKingdom.name} <ArrowRight className="inline w-3.5 h-3.5 text-stone-500" /> {directionKingdom.name}
                </p>
                <p className="text-xs italic text-stone-400 font-serif">"{rulingKingdom.keyPhrase}"</p>
              </div>
            </div>
          </div>

          {/* FUNDAMENTO PRÁTICO DE FEITIÇARIA, FIRMEZA & MACUMBA DESTA CAÍDA */}
          {hasSubscription ? (() => {
            const macumba = getMacumbaFundamentoForCast(cast);
            return (
              <div className={`rounded-2xl p-5 border space-y-4 shadow-xl ${
                isPositive
                  ? 'bg-gradient-to-br from-emerald-950/30 via-black to-zinc-950 border-emerald-800/50'
                  : 'bg-gradient-to-br from-rose-950/40 via-black to-zinc-950 border-rose-800/60'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
                  <div>
                    <span className={`text-[10px] font-mono uppercase tracking-widest font-bold block ${
                      isPositive ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {macumba.tipoOperacao}
                    </span>
                    <h4 className="text-sm md:text-base font-serif font-bold text-amber-300 mt-0.5">
                      {macumba.subtituloOperacao}
                    </h4>
                  </div>
                  <span className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded-lg border font-bold shrink-0 ${
                    isPositive
                      ? 'bg-emerald-950/80 text-emerald-200 border-emerald-700/60'
                      : 'bg-rose-950/80 text-rose-200 border-rose-700/60'
                  }`}>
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
                          <span key={hIdx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-200 border border-emerald-800/50">
                            {herb}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-stone-300 leading-relaxed">{macumba.banhoEDefumacao}</p>
                  </div>
                </div>
              </div>
            );
          })() : null}
        </div>

        {/* 2. ENTIDADES DO CRUZAMENTO & TRATADO PROFUNDO (BLOQUEADO NO MODO GRATUITO) */}
        {!hasSubscription ? (
          <div className="bg-gradient-to-r from-red-950/30 via-black to-amber-950/30 p-5 rounded-2xl border border-red-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-red-950/60 border border-red-800/50 shrink-0">
                <Lock className="w-5 h-5 text-amber-400" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm md:text-base font-serif font-bold text-amber-300">
                  Tratado Profundo do Cruzamento, Exus & Pombagiras e Oferendas Bloqueados
                </h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Você está visualizando a <strong className="text-stone-200">Prévia Gratuita de 6 Caídas</strong>. Assine para liberar os Guardiões que respondem neste cruzamento ({rulingKingdom.name} × {directionKingdom.name}), suas oferendas, ervas, a 7ª Caída (Ancestralidade/Raiz) e o Oráculo Interativo.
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
        ) : (() => {
          const allEntities = entityResult.allCrossingEntities || [];
          const crossingExus = entityResult.crossingExus || [];
          const crossingPombagiras = entityResult.crossingPombagiras || [];

          const displayedEntities = allEntities.filter(ent => {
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
              ent.herbs.some(h => h.toLowerCase().includes(q))
            );
          });

          const currentChosen = chosenEntitiesByStep[idx];

          return (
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
                    Seletor de Exus e Pombagiras que respondem pela {definition.title}. O Tridente aponta para o {directionKingdom.name} convocando este cruzamento.
                  </p>
                </div>

                {/* FILTRO INTERATIVO: TODOS | EXUS | POMBAGIRAS */}
                <div className="flex items-center bg-black p-1 rounded-xl border border-zinc-800 shrink-0">
                  <button
                    onClick={() => setEntityFilter('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      entityFilter === 'all'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    Todos ({allEntities.length})
                  </button>
                  <button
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

              {/* BARRA DE BUSCA RÁPIDA NO CRUZAMENTO */}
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
                    onClick={() => setEntitySearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-500 hover:text-stone-300 cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* GUARDIÃO DE FIRMATURA SELECIONADO PELO OFFICIANTE */}
              {currentChosen && (
                <div className="bg-gradient-to-r from-amber-950/60 via-black to-red-950/60 border border-amber-500/60 rounded-2xl p-4 flex items-center justify-between flex-wrap gap-2 shadow-lg animate-fadeIn">
                  <div className="flex items-center gap-2.5">
                    <Star className="w-5 h-5 text-amber-400 fill-amber-400 shrink-0" />
                    <div>
                      <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block">
                        Guardião de Firmatura Ativo na {definition.title}:
                      </span>
                      <strong className="text-stone-100 font-serif text-sm">
                        {currentChosen.name} ({currentChosen.type === 'exu' ? 'Linhagem Exu' : 'Linhagem Pombagira'})
                      </strong>
                    </div>
                  </div>
                  <button
                    onClick={() => setChosenEntitiesByStep({ ...chosenEntitiesByStep, [idx]: null })}
                    className="text-xs text-stone-400 hover:text-stone-200 underline font-mono cursor-pointer"
                  >
                    Trocar Guardião
                  </button>
                </div>
              )}

              {/* LISTA / GRID DE ENTIDADES QUE FALAM NO CRUZAMENTO */}
              {displayedEntities.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {displayedEntities.map((ent) => {
                    const isExpanded = expandedEntityId === ent.id;
                    const isChosen = currentChosen?.id === ent.id;
                    const isDirectBridge = 
                      (ent.primaryKingdom === rulingKingdom.id && ent.secondaryKingdoms.includes(directionKingdom.id)) ||
                      (ent.primaryKingdom === directionKingdom.id && ent.secondaryKingdoms.includes(rulingKingdom.id));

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
                              <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${ent.type === 'exu' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.7)]' : 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.7)]'}`} />
                              <h5 className="text-sm md:text-base font-serif font-bold text-stone-100 tracking-wide">
                                {ent.name}
                              </h5>
                            </div>
                            <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded shrink-0 ${
                              ent.type === 'exu' ? 'bg-red-950 text-red-300 border border-red-800/60' : 'bg-purple-950 text-purple-200 border border-purple-800/60'
                            }`}>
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
                              <span className="text-stone-500">
                                {ent.primaryKingdom.toUpperCase()}
                              </span>
                            </div>
                            <span className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-0.5">
                              {isExpanded ? 'Recolher' : 'Ver Fundamento'}
                              {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                            </span>
                          </div>
                        </div>

                        {/* DETALHES EXPANDIDOS: ATUAÇÃO, PERSONALIDADE, RAIZ ANCESTRAL, OFERENDA */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="px-4 pb-4 pt-2 border-t border-zinc-900 bg-zinc-950/70 space-y-3 text-xs"
                            >
                              <p className="text-stone-300 leading-relaxed font-sans">
                                {ent.description}
                              </p>

                              {(ent.personalityArchetype || ent.ancestralRootRole || ent.oracleVoice) && (
                                <div className="space-y-2 bg-zinc-900/70 p-3 rounded-xl border border-amber-900/30 text-[11px]">
                                  {ent.personalityArchetype && (
                                    <div>
                                      <strong className="text-amber-300 font-mono uppercase block">Arquétipo de Personalidade:</strong>
                                      <span className="text-stone-200 leading-relaxed">{ent.personalityArchetype}</span>
                                    </div>
                                  )}
                                  {ent.ancestralRootRole && (
                                    <div>
                                      <strong className="text-purple-300 font-mono uppercase block">Atuação na Raiz Ancestral & Coroa:</strong>
                                      <span className="text-stone-200 leading-relaxed">{ent.ancestralRootRole}</span>
                                    </div>
                                  )}
                                  {ent.oracleVoice && (
                                    <div className="pt-1 border-t border-zinc-800">
                                      <strong className="text-red-400 font-mono uppercase block">Voz Oracular do Guardião:</strong>
                                      <span className="text-amber-200 font-serif italic">"{ent.oracleVoice}"</span>
                                    </div>
                                  )}
                                </div>
                              )}

                              <div className="space-y-1.5 bg-black p-3 rounded-xl border border-zinc-900 text-[11px]">
                                <div>
                                  <strong className="text-amber-400 font-mono uppercase block">Padê & Firmatura:</strong>
                                  <span className="text-stone-200">{ent.offerings}</span>
                                </div>
                                <div>
                                  <strong className="text-amber-400 font-mono uppercase block">Bebida & Fumo Ritual:</strong>
                                  <span className="text-stone-200">{ent.beverage} • {ent.smoke}</span>
                                </div>
                                <div>
                                  <strong className="text-amber-400 font-mono uppercase block">Ervas de Fundamento:</strong>
                                  <span className="text-stone-200">{ent.herbs.join(', ')}</span>
                                </div>
                              </div>

                              <div className="pt-1 flex justify-end">
                                <button
                                  onClick={() => setChosenEntitiesByStep({ ...chosenEntitiesByStep, [idx]: ent })}
                                  className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                                    isChosen
                                      ? 'bg-amber-500 text-slate-950 shadow-md'
                                      : 'bg-zinc-900 hover:bg-zinc-800 text-amber-300 border border-amber-500/40'
                                  }`}
                                >
                                  <Star className={`w-3.5 h-3.5 ${isChosen ? 'fill-slate-950' : 'text-amber-400'}`} />
                                  <span>{isChosen ? 'Guardião Firmatório Desta Caída' : 'Escolher como Firmatura Desta Caída'}</span>
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-6 text-stone-500 text-xs font-mono">
                  Nenhum guardião encontrado com o filtro "{entitySearch}". Limpe a busca para ver todas as entidades do cruzamento.
                </div>
              )}
            </div>
          );
        })()}

        {/* 3. REVELAÇÃO DA RAIZ ANCESTRAL DA COROA NA 7ª CAÍDA */}
        {hasSubscription && isStep7 && (
          <div className="bg-gradient-to-r from-red-950/60 via-black to-amber-950/50 p-6 md:p-8 rounded-3xl border border-amber-500/60 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-amber-900/50 pb-4">
              <div className="flex items-center gap-3">
                <Sparkles className="w-7 h-7 text-amber-400 animate-pulse shrink-0" />
                <div>
                  <h4 className="text-xl md:text-2xl font-serif font-bold text-amber-300 tracking-wide">
                    👑 Guardiões de Raiz Ancestral & Coroa do Consulente
                  </h4>
                  <p className="text-xs md:text-sm text-stone-300">
                    Revelação da 7ª Caída no Cruzamento {rulingKingdom.name} × {directionKingdom.name} ({isPositive ? 'Maioral + Concordância' : 'Maioral − Cobrança de Raiz'})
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

            {/* EXU E POMBAGIRA DA RAIZ ANCESTRAL DA PESSOA */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              {entityResult.ancestralEntities.exuAncestral && (
                <div className="bg-black/90 p-6 rounded-2xl border border-red-800/70 space-y-3.5 shadow-2xl hover:border-red-600/80 transition-all">
                  <div className="flex items-center justify-between border-b border-red-900/40 pb-2.5">
                    <span className="text-xs uppercase font-mono text-red-400 font-bold tracking-wider">Guardião Ancestral de Raiz</span>
                    <span className="text-xs font-mono font-bold uppercase bg-red-950 text-red-200 px-2.5 py-0.5 rounded border border-red-700">Linhagem Exu</span>
                  </div>
                  <h5 className="text-2xl md:text-3xl font-serif text-amber-300 font-bold tracking-wide leading-tight drop-shadow-md">
                    {entityResult.ancestralEntities.exuAncestral.name}
                  </h5>
                  <p className="text-sm text-amber-100/90 font-serif italic border-l-2 border-red-600/60 pl-3 my-1.5 font-medium">{entityResult.ancestralEntities.exuAncestral.meaning}</p>
                  <p className="text-sm text-stone-200 leading-relaxed font-sans">{entityResult.ancestralEntities.exuAncestral.description}</p>
                  
                  {(entityResult.ancestralEntities.exuAncestral.personalityArchetype || entityResult.ancestralEntities.exuAncestral.ancestralRootRole || entityResult.ancestralEntities.exuAncestral.oracleVoice) && (
                    <div className="bg-red-950/20 p-3.5 rounded-xl border border-red-900/40 space-y-2 text-xs">
                      {entityResult.ancestralEntities.exuAncestral.personalityArchetype && (
                        <div>
                          <strong className="text-amber-300 font-mono uppercase text-[10px] block">Traço de Personalidade na Coroa:</strong>
                          <span className="text-stone-200">{entityResult.ancestralEntities.exuAncestral.personalityArchetype}</span>
                        </div>
                      )}
                      {entityResult.ancestralEntities.exuAncestral.ancestralRootRole && (
                        <div>
                          <strong className="text-red-300 font-mono uppercase text-[10px] block">Missão na Raiz Ancestral:</strong>
                          <span className="text-stone-200">{entityResult.ancestralEntities.exuAncestral.ancestralRootRole}</span>
                        </div>
                      )}
                      {entityResult.ancestralEntities.exuAncestral.oracleVoice && (
                        <div className="pt-1 border-t border-red-900/30">
                          <strong className="text-amber-400 font-mono uppercase text-[10px] block">Sentença do Guardião:</strong>
                          <span className="text-amber-200 font-serif italic">"{entityResult.ancestralEntities.exuAncestral.oracleVoice}"</span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 text-xs md:text-sm text-stone-300 space-y-2">
                    <div><strong className="text-amber-400 font-mono uppercase text-[11px] block">Firmamento / Oferenda:</strong> <span className="text-stone-100 font-medium">{entityResult.ancestralEntities.exuAncestral.offerings}</span></div>
                    <div><strong className="text-amber-400 font-mono uppercase text-[11px] block">Bebida & Fumo:</strong> <span className="text-stone-100 font-medium">{entityResult.ancestralEntities.exuAncestral.beverage} • {entityResult.ancestralEntities.exuAncestral.smoke}</span></div>
                    <div><strong className="text-amber-400 font-mono uppercase text-[11px] block">Ervas de Raiz:</strong> <span className="text-stone-100 font-medium">{entityResult.ancestralEntities.exuAncestral.herbs.join(', ')}</span></div>
                  </div>
                </div>
              )}

              {entityResult.ancestralEntities.pombagiraAncestral && (
                <div className="bg-black/90 p-6 rounded-2xl border border-purple-800/70 space-y-3.5 shadow-2xl hover:border-purple-600/80 transition-all">
                  <div className="flex items-center justify-between border-b border-purple-900/40 pb-2.5">
                    <span className="text-xs uppercase font-mono text-purple-400 font-bold tracking-wider">Guardiã Ancestral de Raiz</span>
                    <span className="text-xs font-mono font-bold uppercase bg-purple-950 text-purple-200 px-2.5 py-0.5 rounded border border-purple-700">Linhagem Pombagira</span>
                  </div>
                  <h5 className="text-2xl md:text-3xl font-serif text-amber-300 font-bold tracking-wide leading-tight drop-shadow-md">
                    {entityResult.ancestralEntities.pombagiraAncestral.name}
                  </h5>
                  <p className="text-sm text-amber-100/90 font-serif italic border-l-2 border-purple-600/60 pl-3 my-1.5 font-medium">{entityResult.ancestralEntities.pombagiraAncestral.meaning}</p>
                  <p className="text-sm text-stone-200 leading-relaxed font-sans">{entityResult.ancestralEntities.pombagiraAncestral.description}</p>
                  
                  {(entityResult.ancestralEntities.pombagiraAncestral.personalityArchetype || entityResult.ancestralEntities.pombagiraAncestral.ancestralRootRole || entityResult.ancestralEntities.pombagiraAncestral.oracleVoice) && (
                    <div className="bg-purple-950/20 p-3.5 rounded-xl border border-purple-900/40 space-y-2 text-xs">
                      {entityResult.ancestralEntities.pombagiraAncestral.personalityArchetype && (
                        <div>
                          <strong className="text-amber-300 font-mono uppercase text-[10px] block">Traço de Personalidade na Coroa:</strong>
                          <span className="text-stone-200">{entityResult.ancestralEntities.pombagiraAncestral.personalityArchetype}</span>
                        </div>
                      )}
                      {entityResult.ancestralEntities.pombagiraAncestral.ancestralRootRole && (
                        <div>
                          <strong className="text-purple-300 font-mono uppercase text-[10px] block">Missão na Raiz Ancestral:</strong>
                          <span className="text-stone-200">{entityResult.ancestralEntities.pombagiraAncestral.ancestralRootRole}</span>
                        </div>
                      )}
                      {entityResult.ancestralEntities.pombagiraAncestral.oracleVoice && (
                        <div className="pt-1 border-t border-purple-900/30">
                          <strong className="text-amber-400 font-mono uppercase text-[10px] block">Sentença da Guardiã:</strong>
                          <span className="text-amber-200 font-serif italic">"{entityResult.ancestralEntities.pombagiraAncestral.oracleVoice}"</span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 text-xs md:text-sm text-stone-300 space-y-2">
                    <div><strong className="text-amber-400 font-mono uppercase text-[11px] block">Firmamento / Oferenda:</strong> <span className="text-stone-100 font-medium">{entityResult.ancestralEntities.pombagiraAncestral.offerings}</span></div>
                    <div><strong className="text-amber-400 font-mono uppercase text-[11px] block">Bebida & Fumo:</strong> <span className="text-stone-100 font-medium">{entityResult.ancestralEntities.pombagiraAncestral.beverage} • {entityResult.ancestralEntities.pombagiraAncestral.smoke}</span></div>
                    <div><strong className="text-amber-400 font-mono uppercase text-[11px] block">Ervas de Raiz:</strong> <span className="text-stone-100 font-medium">{entityResult.ancestralEntities.pombagiraAncestral.herbs.join(', ')}</span></div>
                  </div>
                </div>
              )}
            </div>
          </div>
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
                  <h2 className="text-2xl font-serif font-bold text-amber-300">Desbloqueie o Oráculo Sagrado & a 7ª Caída</h2>
                  <p className="text-stone-400 text-sm leading-relaxed">
                    Libere a <strong className="text-stone-200">7ª Caída (Ancestralidade, Raiz Espiritual e Coroa)</strong>, o <strong className="text-stone-200">Arquétipo de Personalidade</strong>, o Tratado Sacerdotal das Caídas, o Oráculo Interativo e todo o acervo dos 7 Reinos.
                  </p>
                </div>
                
                <div className="bg-black p-5 rounded-2xl border border-zinc-900 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <span className="text-stone-300 font-medium font-serif">Acesso Completo ao Oráculo & 7ª Caída</span>
                    <span className="text-amber-400 font-bold text-sm">Chave Oficial</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-stone-300">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> 7ª Caída Liberada (Raiz Ancestral, Exu e Pombagira de Coroa)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Fundamento Prático de Feitiçaria (Macumba, Padê, Ervas e Firmeza)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Tratado Sacerdotal das 7 Caídas, Síntese Cruzada e Oráculo Interativo</li>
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
            <Flame className="w-5 h-5 text-red-500" />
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
              <Flame className="w-4 h-4 text-red-500" />
              <span>{hasSubscription ? '1. Consulta Ritual (7 Caídas)' : '1. Prévia do Jogo (6 Caídas)'}</span>
            </button>

            <button
              onClick={() => {
                if (!hasSubscription) {
                  setShowPaywall(true);
                  return;
                }
                setStudyInitialCaida(1);
                setMode('study');
              }}
              className={`text-xs px-3.5 py-1.5 rounded-xl border font-medium flex items-center gap-1.5 transition-all ${
                mode === 'study' && hasSubscription
                  ? 'bg-amber-950 text-amber-200 border-amber-500/70 shadow-md ring-1 ring-amber-500/40 font-bold'
                  : 'bg-zinc-950 text-amber-400 hover:bg-zinc-900 border-amber-900/40'
              }`}
            >
              {hasSubscription ? <BookOpen className="w-4 h-4 text-amber-400" /> : <Lock className="w-3.5 h-3.5 text-amber-400" />}
              <span>2. Estudo Completo das 7 Caídas</span>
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
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Reza de Abertura</span>
            </button>

            {isAdmin && onOpenTataStudio && (
              <button
                type="button"
                onClick={onOpenTataStudio}
                className="text-xs px-3.5 py-1.5 rounded-xl border font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md bg-gradient-to-r from-amber-950/70 to-red-950/70 text-amber-300 hover:brightness-125 border-amber-500/60"
                title="Abrir Atendimento do Tata & Oráculo Interativo Completo"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>🔮 Atendimento do Tata (Oráculo Interativo & I.A.)</span>
              </button>
            )}

            {isAdmin && (
              <button
                onClick={() => setIsHistoryModalOpen(true)}
                className="text-xs bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 px-3.5 py-1.5 rounded-xl border border-amber-500/30 transition-colors font-medium flex items-center gap-1.5 shadow-sm ml-auto cursor-pointer"
                title="Exclusivo Admin: Acessar banco de registros e consultas salvas"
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
            <span>Esta consulta de 7 Caídas foi gravada no Banco de Registros do Admin!</span>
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
                    if (!hasSubscription) {
                      setShowPaywall(true);
                      return;
                    }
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
                  title={hasSubscription ? `Etapa ${def.id}: ${def.title} (Clique para estudar no Compêndio)` : `Etapa ${def.id}: ${def.title} (Exclusivo para Assinantes)`}
                >
                  <span className="text-[10px] font-mono font-bold flex items-center gap-1">
                    {isLockedStep && <Lock className="w-2.5 h-2.5 text-amber-400" />}
                    ETAPA {def.id}
                  </span>
                  <span className="text-[9px] font-serif truncate max-w-full hidden sm:block">{def.title.split(':')[1]?.trim() || def.title}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {hasSubscription && mode === 'study' ? (
        <OracleStudyGuide 
          initialCaida={studyInitialCaida}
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
              hasSubscription={true}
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
                    <span>🔒 DESBLOQUEAR 7ª CAÍDA (EXU & POMBAGIRA DE RAIZ)</span>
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
                    <Flame className="w-6 h-6 text-amber-300 animate-pulse" />
                    <span>
                      {isThrowing
                        ? 'Invocando e Lançando Búzios...'
                        : `⚡ LANÇAR BÚZIOS PARA A ETAPA ${currentStep}: ${caidasDefinitions[currentStep - 1].title}`}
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
                      <span>📄 PDF p/ Cliente</span>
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
                      title="Copiar prontuário técnico completo de chão para o Tata"
                    >
                      <Copy className="w-3.5 h-3.5 text-amber-400" />
                      <span>{adminCopyNotice || '2. Copiar p/ Mim (Tata)'}</span>
                    </button>
                  </>
                )}
                {completedCaidas.length > 0 && (
                  <span className="text-xs text-stone-400 font-mono">
                    Etapa {completedCaidas.length} de 7 concluída
                  </span>
                )}
              </div>
            </div>

            {completedCaidas.length === 0 ? (
              <div className="p-8 text-center bg-black border border-zinc-900 rounded-3xl space-y-3">
                <Flame className="w-8 h-8 text-red-500 mx-auto opacity-60" />
                <h4 className="text-stone-300 font-serif font-semibold text-lg">O Jogo Está Pronto para Começar</h4>
                <p className="text-stone-400 text-xs max-w-md mx-auto leading-relaxed">
                  Clique no botão vermelho acima para efetuar o 1º Lançamento (Etapa 1: Personalidade & Estado Atual). A cada jogada, o relatório da caída será construído aqui passo a passo!
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {completedCaidas.map((cast, idx) => renderCaidaCard(cast, idx))}

                {/* SÍNTESE CRUZADA SACERDOTAL DA MESA COMPLETA (QUANDO AS 7 CAÍDAS SÃO CONCLUÍDAS) */}
                {hasSubscription && completedCaidas.length === 7 && (() => {
                  const synthesis = generateCrossedTableSynthesis(completedCaidas);
                  if (!synthesis) return null;
                  return (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gradient-to-br from-amber-950/40 via-black to-red-950/40 border-2 border-amber-500/70 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-amber-800/50 pb-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                            Cruzamento Global das 7 Caídas • Visão de Tata / Nganga
                          </span>
                          <h3 className="text-xl md:text-2xl font-serif font-bold text-amber-200 flex items-center gap-2">
                            <Sparkles className="w-6 h-6 text-amber-400 shrink-0" />
                            <span>{synthesis.overallVerdictTitle}</span>
                          </h3>
                        </div>
                        <span className="text-xs font-mono uppercase px-3.5 py-1.5 rounded-xl bg-black/90 text-amber-300 border border-amber-600/60 font-bold shrink-0">
                          {synthesis.headVsDemandDiagnosis.badge}
                        </span>
                      </div>

                      <div className="bg-black/80 p-4 rounded-2xl border border-amber-500/30 text-xs md:text-sm text-stone-200 leading-relaxed">
                        <strong className="text-amber-400 font-mono uppercase text-[11px] block mb-1">
                          Veredito Geral da Mesa:
                        </strong>
                        {synthesis.overallVerdictSummary}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm">
                        <div className="bg-zinc-950/90 p-4 rounded-2xl border border-zinc-800 space-y-1.5">
                          <strong className="text-amber-300 font-mono uppercase text-[11px] block">
                            1. {synthesis.headVsDemandDiagnosis.title}:
                          </strong>
                          <p className="text-stone-300 leading-relaxed">{synthesis.headVsDemandDiagnosis.analysis}</p>
                        </div>

                        <div className="bg-zinc-950/90 p-4 rounded-2xl border border-zinc-800 space-y-1.5">
                          <strong className="text-emerald-400 font-mono uppercase text-[11px] block">
                            2. {synthesis.loveAndGoldDiagnosis.title}:
                          </strong>
                          <p className="text-stone-300 leading-relaxed">{synthesis.loveAndGoldDiagnosis.analysis}</p>
                        </div>

                        <div className="bg-zinc-950/90 p-4 rounded-2xl border border-zinc-800 space-y-1.5">
                          <strong className="text-rose-400 font-mono uppercase text-[11px] block">
                            3. {synthesis.bodyAndHealthDiagnosis.title}:
                          </strong>
                          <p className="text-stone-300 leading-relaxed">{synthesis.bodyAndHealthDiagnosis.analysis}</p>
                        </div>

                        <div className="bg-zinc-950/90 p-4 rounded-2xl border border-zinc-800 space-y-1.5">
                          <strong className="text-purple-300 font-mono uppercase text-[11px] block">
                            4. {synthesis.ancestralCrownEcho.title}:
                          </strong>
                          <p className="text-stone-300 leading-relaxed">{synthesis.ancestralCrownEcho.analysis}</p>
                        </div>
                      </div>

                      <div className="bg-black/90 p-5 rounded-2xl border border-amber-600/50 space-y-3">
                        <strong className="text-amber-400 font-mono uppercase text-xs block">
                          5. Ordem Sacerdotal de Execução dos Trabalhos (Prioridade de Macumba & Firmeza):
                        </strong>
                        <div className="space-y-2.5">
                          {synthesis.priorityOrder.map((p) => (
                            <div key={p.step} className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800 space-y-1">
                              <span className="text-amber-300 font-mono text-xs font-bold block">{p.title}</span>
                              <p className="text-stone-300 text-xs leading-relaxed">{p.instruction}</p>
                            </div>
                          ))}
                        </div>
                      </div>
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
