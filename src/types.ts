/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Chapter {
  id: string;
  title: string;
  subtitle: string;
  sections: {
    title: string;
    content: string;
    image?: string;
    imageCaption?: string;
  }[];
}

export interface Kingdom {
  id: string;
  name: string;
  description: string;
  element: string;
  motto: string;
  detailedProse: string;
  lunarPhase: string;
  colors: string[];
  tuxaua: string;
  oferenda: string;
  sacrifice: string;
  erva: string;
  ervaUso: string;
  crystal: string;
  metal: string;
  places: string[];
  direction: string;
  timeOfDay: string;
  humanAttribute: string;
  sigilSVGSeed: number;
  exus?: string[];
  pombaGiras?: string[];
  malandros?: string[];
  mirins?: string[];
  image?: string;
}

export interface PastReadingStep {
  step: number;
  title: string;
  rulingKingdom: string;
  directionKingdom: string;
  openCowries: number; // 0 (todos fechados) ou 1 a 7
  maioral: "positive" | "negative";
  practicalGuidance?: string;
  spiritualCounsel?: string;
}

export interface PastReading {
  id: string;
  timestamp: string;
  question?: string;
  outcomeKingdomId?: string;
  polarity?: "positive" | "negative";
  totalCaidas?: number;
  caidasSummary?: PastReadingStep[];
  ancestralExu?: string;
  ancestralPombagira?: string;
  notes?: string;
  consultantName?: string;
}

export interface PhoneticGuide {
  audioSimulatedText: string;
  pronunciationSimulation: string;
  syllabicSeparation: string;
  soundExplanation: string;
  portugueseComparison: string;
}

export interface DictionaryEntry {
  id: string;
  word: string;
  originalWriting: string;
  pronunciation: string;
  variations: string[];
  originLanguage: "Tupi Antigo" | "Tupi-Guarani" | "Kimbundu" | "Kikongo" | "Umbundu" | "Yorùbá" | "Mandinka" | "Vocabulário Ritual" | "Dicionário Quimbandeiro" | "Palavras Brasileiras Indígenas" | "Palavras Brasileiras Africanas";
  literalMeaning: string;
  culturalMeaning: string;
  spiritualMeaning: string;
  historicalContext: string;
  examplesOfUse: string[];
  wordEvolution: string;
  currentUsageInBrazil: string;
  relatedWords: string[];
  historicalSource: string;
  relevanceToTradition: string;
  phoneticGuide: PhoneticGuide;
}

export interface AncestralEntity {
  id: string;
  name: string;
  type: "exu" | "pombagira" | "malandro" | "mirim";
  primaryKingdom: string; // kingdom id (e.g., "encruzilhada")
  secondaryKingdoms: string[]; // kingdom ids or custom string names
  meaning: string; // o que significa o nome (e.g. o título Rei etc)
  numberSeven?: string; // opcional: o significado do número 7 apenas para entidades que levam "7" no nome
  beverage: string; // bebida
  smoke: string; // fumo
  offerings: string; // oferendas
  herbs: string[]; // ervas
  description: string; // texto sobre a entidade
  personalityArchetype?: string; // postura de cabeça e personalidade na coroa do consulente (1ª e 7ª Caída)
  ancestralRootRole?: string; // atuação na raiz ancestral, linhagem e corte de padrões hereditários (7ª Caída)
  oracleVoice?: string; // mensagem e diretriz direta da entidade quando responde no oráculo
  falanges?: AncestralEntity[]; // New field
}

export interface TataCaidaEntry {
  stepNumber: number; // 1 to 9 (1-7 principais + 8 Exu Ancestral + 9 Pombagira Ancestral)
  title: string;
  theme: string;
  isMounted?: boolean;
  isCustomPrescription?: boolean;
  openCowries: number; // 0 (todos fechados, reino pelo tridente) ou 1 a 7
  rulingKingdomKey: string;
  rulingKingdomName: string;
  tridentDirection: number; // 1 to 7
  directionKingdomKey: string;
  directionKingdomName: string;
  maioral: "positive" | "negative";
  coinFace: "cara" | "coroa"; // cara = espiritual, coroa = material
  polarity: "exu" | "pombagira";
  chosenEntity?: string;
  // Edição livre do Tata explicitamente marcada: só com esta marca um
  // nome fora das possibilidades do cruzamento vale e sobrevive à
  // troca de cast.
  chosenEntityFreeEdit?: boolean;
  // Nas caídas extras (8 Exu / 9 Pombagira): true só quando o Tata fixou/confirmou manualmente.
  entityConfirmedByTata?: boolean;
  customAncestralExu?: string;
  customAncestralExuFreeEdit?: boolean;
  customAncestralPombagira?: string;
  customAncestralPombagiraFreeEdit?: boolean;
  // 7ª Caída: cruzamentos separados para confirmar Exu Ancestral e Pombagira Ancestral
  ancestralExuRulingKingdomKey?: string;
  ancestralExuRulingKingdomName?: string;
  ancestralExuDirectionKey?: string;
  ancestralExuDirectionKingdomName?: string;
  ancestralPombagiraRulingKingdomKey?: string;
  ancestralPombagiraRulingKingdomName?: string;
  ancestralPombagiraDirectionKey?: string;
  ancestralPombagiraDirectionKingdomName?: string;
  // Nota sacerdotal interna do Tata: nunca vai ao cliente.
  sacerdotalNotes?: string;
  // Observação escrita para o cliente: só esta vai ao relatório dele.
  clientNotes?: string;
  prescription?: {
    operationType: string;
    deliveryLocation: string;
    padeBase: string;
    crossingTouch: string;
    herbs: string[];
    bathsAndSmokes: string;
    liturgicalAction: string;
    dayOfWeek?: string;
    lunarPhase?: string;
    animalSacrifice?: string;
    concreteElements?: string[];
  };
}

export interface TataConsultationRecord {
  id: string;
  timestamp: string;
  consultantName: string;
  consultantBirthDate?: string;
  consultantPhone?: string;
  consultationReason: string;
  generalNotes?: string;
  status: "em_andamento" | "concluido" | "trabalho_pendente" | "retorno_agendado";
  customAncestralExu?: string;
  customAncestralPombagira?: string;
  caidas: TataCaidaEntry[];
  aiAnalysis?: {
    generatedAt: string;
    modelUsed: string;
    rawText: string;
  };
}
