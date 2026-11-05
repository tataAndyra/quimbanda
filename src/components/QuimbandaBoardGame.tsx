import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCw, Volume2, VolumeX, Lock, Move } from 'lucide-react';
import { CastResult, oracleKingdoms, generateCast, isCoinSpiritual, getGeometricPolarity, getKingdomShortName } from '../data/oracle';
import { renderKingdomDataSymbol } from '../App';

interface QuimbandaBoardGameProps {
  currentCast?: CastResult;
  onCastComplete?: (cast: CastResult) => void;
  onUpdateCast?: (cast: CastResult) => void;
  isInteractiveMode?: boolean;
  stepNumber?: number;
  isThrowing?: boolean;
  hasSubscription?: boolean;
  onRequireSubscription?: () => void;
  allowManualDirectClick?: boolean;
  selectedCaidaTitle?: string;
}

// Ritual Audio Player using uploaded /Leather_and_Earth.mp3
class SoundEffects {
  private audio: HTMLAudioElement | null = null;
  public enabled: boolean = true;
  public isCongoLooping: boolean = false;
  private isManualContinuous: boolean = false;
  private stopTimer: number | null = null;

  private getAudio(): HTMLAudioElement {
    if (!this.audio) {
      this.audio = new Audio('/Leather_and_Earth.mp3');
      this.audio.loop = true;
      this.audio.volume = 0.75;
    }
    return this.audio;
  }

  private clearStopTimer() {
    if (this.stopTimer !== null) {
      window.clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }
  }

  // Plays from the beginning (0s) for 10 seconds and stops automatically, unless continuous mode is active
  playForTenSeconds(onLoopStateChange?: (playing: boolean) => void) {
    if (!this.enabled) return;
    if (this.isManualContinuous && this.isCongoLooping) {
      return;
    }

    this.clearStopTimer();
    this.isCongoLooping = true;

    try {
      const audio = this.getAudio();
      audio.loop = false;
      audio.currentTime = 0;
      audio.play().catch(() => {
        // Ignore autoplay restrictions
      });
    } catch {
      // Audio fallback
    }

    if (onLoopStateChange) onLoopStateChange(true);

    this.stopTimer = window.setTimeout(() => {
      this.stopTimer = null;
      if (!this.isManualContinuous) {
        this.isCongoLooping = false;
        try {
          if (this.audio) {
            this.audio.pause();
            this.audio.currentTime = 0;
          }
        } catch {
          // Audio fallback
        }
        if (onLoopStateChange) onLoopStateChange(false);
      }
    }, 10000);
  }

  // Continuous loop only when user explicitly clicks the button
  startCongoLoop(onLoopStateChange?: (playing: boolean) => void) {
    this.clearStopTimer();
    this.enabled = true;
    this.isManualContinuous = true;
    this.isCongoLooping = true;
    try {
      const audio = this.getAudio();
      audio.loop = true;
      audio.play().catch(() => {
        // Ignore autoplay restrictions until user interaction
      });
    } catch {
      // Audio fallback
    }
    if (onLoopStateChange) onLoopStateChange(true);
  }

  stopCongoLoop(onLoopStateChange?: (playing: boolean) => void) {
    this.clearStopTimer();
    this.isManualContinuous = false;
    this.isCongoLooping = false;
    try {
      if (this.audio) {
        this.audio.pause();
      }
    } catch {
      // Audio fallback
    }
    if (onLoopStateChange) onLoopStateChange(false);
  }

  toggleCongoLoop(onLoopStateChange?: (playing: boolean) => void): boolean {
    if (this.isCongoLooping && this.isManualContinuous) {
      this.stopCongoLoop(onLoopStateChange);
      return false;
    } else {
      this.startCongoLoop(onLoopStateChange);
      return true;
    }
  }

  playToqueCongoPattern() {
    this.playForTenSeconds();
  }

  playShells() {
    // Removed synthesized oscillator noise
  }

  playCoin() {
    // Removed synthesized oscillator noise
  }

  playDrum() {
    // Removed synthesized oscillator noise
  }
}

const sfx = new SoundEffects();

// Inspection item details
interface BoardItemInfo {
  name: string;
  type: string;
  symbolism: string;
  description: string;
}

  const boardItemsList: Record<string, BoardItemInfo> = {
  ponto: {
    name: 'Ponto Riscado em Pemba Branca',
    type: 'Traçado Ritual Sagrado dos 7 Reinos',
    symbolism: 'Cruzamento, firmação e assentamento da mandala Dikenga',
    description: 'Riscado ritual sagrado traçado com giz de pemba branca consagrada. Estabelece a mandala cósmica dos 7 Reinos e o campo de forças para a consulta oracular.'
  },
  trident_peca: {
    name: 'Tridente Único de Ferro Forjado',
    type: 'Peça Sagrada de Direcionamento e Polaridade',
    symbolism: 'Aponta o 2º Reino (Destino) e define a Polaridade: Esquerda e Abaixo = Feminino (Pombagira) | Direita e Acima = Masculino (Exu)',
    description: 'Tridente único de ferro maciço forjado no fogo e no carvão. Lançado sobre o tabuleiro sagrado, aponta o Reino de Destino e determina a Polaridade pela geometria: Esquerda e Abaixo (Feminino / Pombagira) ou Direita e Acima (Masculino / Exu).'
  },
  moeda: {
    name: 'Moeda Ritual de Testemunha (Dois Lados Reais)',
    type: 'Classificador de Instância (Espiritual vs Material)',
    symbolism: 'CARA (Espiritual / Ku-Mpemba) vs COROA (Material / Ku-Nseke)',
    description: 'Moeda metálica consagrada de bronze. Revela se a questão atua primariamente no plano Espiritual/Sutil (Cara) ou no plano Material/Concreto (Coroa).'
  },
  buzio_grande: {
    name: 'Búzio Grande Sagrado (Firmação à Esquerda)',
    type: 'Firmação Receptiva (Pombagira)',
    symbolism: 'Ancoragem de Força Receptiva e Proteção à Esquerda',
    description: 'Búzio africano maior consagrado e assente à esquerda do tabuleiro, representando a sustentação do templo e o mistério de Pombagira.'
  },
  punhal_direita: {
    name: 'Punhal de Aço Ritual (Firmação à Direita)',
    type: 'Firmação Ativa (Exu)',
    symbolism: 'Ancoragem de Força Ativa, Lâmina de Corte e Defesa',
    description: 'Punhal de aço forjado encravado à direita do tabuleiro, representando a lâmina de corte de demandas e defesa dos caminhos.'
  },
  buzio_negro: {
    name: 'Búzio Negro do Maioral (8º Búzio Consagrado)',
    type: 'Firmação Soberana de Exu Maioral',
    symbolism: 'Aberto (+) (Concordância / Luz / Expansão) vs Fechado (−) (Demanda / Tensão / Alerta)',
    description: 'O 8º búzio do jogo: uma concha negra natural consagrada diretamente ao Maioral (é um búzio negro de concha real, NÃO uma moeda). Sua abertura revela se o Maioral aprova, ilumina e concede passagem (+) ou se aponta restrição, cobrança ou quizila (−).'
  },
  buzios_brancos: {
    name: '7 Búzios Brancos Naturais (Origem)',
    type: 'Oráculo dos 7 Reinos Sagrados',
    symbolism: 'Contagem de Búzios Abertos determina o 1º Reino (Origem)',
    description: 'Sete conchas brancas sagradas de búzio africano natural. A quantidade de búzios que caem com a fenda aberta revela qual dos 7 Reinos da Quimbanda rege a matéria investigada.'
  }
};

export const QuimbandaBoardGame: React.FC<QuimbandaBoardGameProps> = ({
  currentCast: propCast,
  onCastComplete,
  onUpdateCast,
  isInteractiveMode = true,
  stepNumber = 1,
  isThrowing: externalIsThrowing,
  hasSubscription = false,
  onRequireSubscription,
  allowManualDirectClick = true,
  selectedCaidaTitle
}) => {
  const [internalCast, setInternalCast] = useState<CastResult>(() => propCast || {
    ...generateCast(),
    fallNumber: stepNumber || 1
  });
  const [localIsThrowing, setLocalIsThrowing] = useState<boolean>(false);
  const isThrowing = externalIsThrowing !== undefined ? externalIsThrowing : localIsThrowing;
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isCongoPlaying, setIsCongoPlaying] = useState<boolean>(false);
  const [selectedItemInfo, setSelectedItemInfo] = useState<BoardItemInfo | null>(null);
  const [showCoinModal, setShowCoinModal] = useState<boolean>(false);
  const [showToolsPhotoModal, setShowToolsPhotoModal] = useState<boolean>(false);
  const [usePhotoAltar, setUsePhotoAltar] = useState<boolean>(true);

  // Interactive drag & individual shell state
  const svgRef = useRef<SVGSVGElement | null>(null);
  const draggingPieceRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    hasMoved: boolean;
  } | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [customPositions, setCustomPositions] = useState<Record<string, { x: number; y: number }>>({});
  const [openShellIds, setOpenShellIds] = useState<number[]>(() => {
    const count = (propCast || internalCast)?.openCowries || 1;
    return Array.from({ length: count }, (_, i) => i);
  });

  useEffect(() => {
    if (propCast) {
      setInternalCast(propCast);
    }
  }, [propCast]);

  const activeCast = propCast || internalCast;

  // Keep openShellIds in sync when openCowries changes from external buttons or random throw
  useEffect(() => {
    if (!activeCast) return;
    const targetOpen = Math.max(1, Math.min(7, activeCast.openCowries));
    setOpenShellIds((prev) => {
      if (prev.length === targetOpen) return prev;
      if (prev.length > targetOpen) {
        return prev.slice(0, targetOpen);
      }
      const next = [...prev];
      for (let i = 0; i < 7 && next.length < targetOpen; i++) {
        if (!next.includes(i)) {
          next.push(i);
        }
      }
      return next;
    });
  }, [activeCast?.openCowries]);

  useEffect(() => {
    if (externalIsThrowing) {
      setCustomPositions({});
      if (soundEnabled) {
        sfx.enabled = soundEnabled;
        sfx.playForTenSeconds((playing) => setIsCongoPlaying(playing));
      }
    }
  }, [externalIsThrowing, soundEnabled]);

  useEffect(() => {
    return () => {
      sfx.stopCongoLoop();
    };
  }, []);

  const isStep7Locked = stepNumber === 7 && !hasSubscription;
  const canManuallyAdjust = Boolean(allowManualDirectClick && isInteractiveMode);

  const handleToggleMaioral = () => {
    if (!activeCast) return;
    if (!canManuallyAdjust) return;
    const nextMaioral = activeCast.maioral === 'positive' ? 'negative' : 'positive';
    const updated: CastResult = { ...activeCast, maioral: nextMaioral };
    setInternalCast(updated);
    if (soundEnabled) sfx.playShells();
    if (onUpdateCast) onUpdateCast(updated);
  };

  const handleToggleCoin = () => {
    if (!activeCast) return;
    if (!canManuallyAdjust) return;
    const nextCoin = isCoinSpiritual(activeCast.coin) ? 'material' : 'espiritual';
    const updated: CastResult = { ...activeCast, coin: nextCoin };
    setInternalCast(updated);
    if (soundEnabled) sfx.playCoin();
    if (onUpdateCast) onUpdateCast(updated);
  };

  const handleSetTridentDirection = (dir: number) => {
    if (!activeCast) return;
    if (!canManuallyAdjust) return;
    const updated: CastResult = {
      ...activeCast,
      tridentDirection: dir,
      polarity: getGeometricPolarity(dir)
    };
    setInternalCast(updated);
    if (soundEnabled) sfx.playShells();
    if (onUpdateCast) onUpdateCast(updated);
  };

  const handleCycleTrident = () => {
    if (!activeCast) return;
    if (!canManuallyAdjust) return;
    const nextDir = (activeCast.tridentDirection % 7) + 1;
    handleSetTridentDirection(nextDir);
  };

  const handleToggleCowrie = (cowrieIdx: number) => {
    if (!activeCast) return;
    if (!canManuallyAdjust) return;
    let nextOpenIds: number[];
    if (openShellIds.includes(cowrieIdx)) {
      if (openShellIds.length > 1) {
        nextOpenIds = openShellIds.filter((id) => id !== cowrieIdx);
      } else {
        // Minimum 1 open cowrie for the 7 Kingdoms: shift to the next shell so the click feels responsive
        nextOpenIds = [(cowrieIdx + 1) % 7];
      }
    } else {
      nextOpenIds = [...openShellIds, cowrieIdx];
    }
    const clampedCount = Math.max(1, Math.min(7, nextOpenIds.length));
    setOpenShellIds(nextOpenIds);
    const updated: CastResult = { ...activeCast, openCowries: clampedCount };
    setInternalCast(updated);
    if (soundEnabled) sfx.playShells();
    if (onUpdateCast) onUpdateCast(updated);
  };

  // Convert pointer event to 400x400 SVG coordinate space
  const getSvgPoint = (e: React.PointerEvent) => {
    const svg = svgRef.current;
    if (!svg) return { x: 200, y: 200 };
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: 200, y: 200 };
    return {
      x: ((e.clientX - rect.left) / rect.width) * 400,
      y: ((e.clientY - rect.top) / rect.height) * 400
    };
  };

  // Find which of the 7 Kingdom sectors (1..7) an (x, y) point on the board aims toward
  const getKingdomDirectionFromPoint = (x: number, y: number): number => {
    const dx = x - 200;
    const dy = y - 200;
    const pointerAngle = Math.atan2(dy, dx);
    let bestId = 1;
    let minDiff = Infinity;
    for (let kId = 1; kId <= 7; kId++) {
      const sectorAngle = ((-90 - ((kId - 1) * 360) / 7) * Math.PI) / 180;
      const diff = Math.abs(Math.atan2(Math.sin(pointerAngle - sectorAngle), Math.cos(pointerAngle - sectorAngle)));
      if (diff < minDiff) {
        minDiff = diff;
        bestId = kId;
      }
    }
    return bestId;
  };

  const handlePiecePointerDown = (e: React.PointerEvent, id: string, currentX: number, currentY: number) => {
    if (!canManuallyAdjust) return;
    e.stopPropagation();
    try {
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    } catch {
      // Ignore pointer capture errors
    }
    const pt = getSvgPoint(e);
    draggingPieceRef.current = {
      id,
      startX: pt.x,
      startY: pt.y,
      origX: currentX,
      origY: currentY,
      hasMoved: false
    };
    setDraggingId(id);
  };

  const handleBoardPointerMove = (e: React.PointerEvent) => {
    const drag = draggingPieceRef.current;
    if (!drag || !activeCast) return;
    const pt = getSvgPoint(e);
    const dx = pt.x - drag.startX;
    const dy = pt.y - drag.startY;
    if (!drag.hasMoved && Math.hypot(dx, dy) > 4) {
      drag.hasMoved = true;
    }
    if (!drag.hasMoved) return;

    let nx = drag.origX + dx;
    let ny = drag.origY + dy;
    // Clamp inside the circular altar cloth (radius 155 from center 200,200)
    const distFromCenter = Math.hypot(nx - 200, ny - 200);
    if (distFromCenter > 152) {
      const scale = 152 / distFromCenter;
      nx = 200 + (nx - 200) * scale;
      ny = 200 + (ny - 200) * scale;
    }

    setCustomPositions((prev) => ({
      ...prev,
      [drag.id]: { x: nx, y: ny }
    }));

    if (drag.id === 'trident') {
      const aimedKingdom = getKingdomDirectionFromPoint(pt.x, pt.y);
      if (aimedKingdom !== activeCast.tridentDirection) {
        const updated: CastResult = {
          ...activeCast,
          tridentDirection: aimedKingdom,
          polarity: getGeometricPolarity(aimedKingdom)
        };
        setInternalCast(updated);
        if (onUpdateCast) onUpdateCast(updated);
      }
    }
  };

  const handleBoardPointerUp = () => {
    const drag = draggingPieceRef.current;
    if (!drag) return;
    draggingPieceRef.current = null;
    setDraggingId(null);

    if (!drag.hasMoved) {
      if (drag.id === 'trident') {
        handleCycleTrident();
      } else if (drag.id === 'coin') {
        handleToggleCoin();
      } else if (drag.id === 'shell-7') {
        handleToggleMaioral();
      } else if (drag.id.startsWith('shell-')) {
        const idx = Number(drag.id.replace('shell-', ''));
        if (!Number.isNaN(idx)) {
          handleToggleCowrie(idx);
        }
      }
    } else if (soundEnabled) {
      sfx.playShells();
    }
  };

  const handleThrow = () => {
    if (isThrowing) return;

    if (isStep7Locked) {
      if (onRequireSubscription) {
        onRequireSubscription();
      }
      return;
    }

    setLocalIsThrowing(true);
    setCustomPositions({});

    sfx.enabled = soundEnabled;
    if (soundEnabled) {
      sfx.playForTenSeconds((playing) => setIsCongoPlaying(playing));
    }

    const generated = generateCast();
    const newCast: CastResult = {
      ...generated,
      fallNumber: stepNumber || 1
    };

    setTimeout(() => {
      setInternalCast(newCast);
      setOpenShellIds(Array.from({ length: newCast.openCowries }, (_, i) => i));
      setLocalIsThrowing(false);
      if (onCastComplete) {
        onCastComplete(newCast);
      } else if (onUpdateCast) {
        onUpdateCast(newCast);
      }
    }, 650);
  };

  // Coordinates for 7 white cowries + 1 black cowrie (supports custom dragged coordinates)
  const getShellPositions = () => {
    if (!activeCast) return [];

    const angles = [25, 75, 125, 175, 225, 275, 325];
    const distances = [78, 84, 76, 88, 80, 82, 76];

    const whiteShells = angles.map((angleDeg, idx) => {
      const rad = (angleDeg - 90) * (Math.PI / 180);
      const isOpen = openShellIds.includes(idx);
      const custom = customPositions[`shell-${idx}`];
      const x = custom ? custom.x : 200 + distances[idx] * Math.cos(rad);
      const y = custom ? custom.y : 200 + distances[idx] * Math.sin(rad);
      const rot = (idx * 59 + 31) % 360;
      return { x, y, isOpen, id: idx, isBlack: false, rot };
    });

    // 8th shell: Black cowrie (Maioral)
    const isMaioralOpen = activeCast.maioral === 'positive';
    const customMaioral = customPositions['shell-7'];
    const maioralShell = {
      x: customMaioral ? customMaioral.x : 200 + 46,
      y: customMaioral ? customMaioral.y : 200 - 46,
      isOpen: isMaioralOpen,
      id: 7,
      isBlack: true,
      rot: 140
    };

    return [...whiteShells, maioralShell];
  };

  const shellPositions = getShellPositions();

  const kingdomSectors = [
    { id: 1, label: "Encruzilhada", key: "encruzilhada" },
    { id: 2, label: "Cruzeiros", key: "cruzeiro" },
    { id: 3, label: "Matas", key: "matas" },
    { id: 4, label: "Cemitério", key: "cemiterio" },
    { id: 5, label: "Almas", key: "almas" },
    { id: 6, label: "Lira", key: "lira" },
    { id: 7, label: "Kalunga Grande", key: "praia" }
  ];

  const rulingKingdomData = activeCast ? oracleKingdoms[activeCast.openCowries] : null;

  // Polaridade única do Tridente (< Esquerda e Abaixo = Feminino | Direita e Acima = Masculino >)
  const getTridentPolarity = (directionKingdomId: number) => {
    const geomPolarity = getGeometricPolarity(directionKingdomId);
    if (geomPolarity === 'pombagira') {
      return {
        text: 'Esquerda e Abaixo — Feminino (Pombagira)',
        color: 'text-purple-400',
        polarity: 'pombagira'
      };
    }
    return {
      text: 'Direita e Acima — Masculino (Exu)',
      color: 'text-red-400',
      polarity: 'exu'
    };
  };

  const tridentPolarity = activeCast ? getTridentPolarity(activeCast.tridentDirection) : null;

  return (
    <div className="relative w-full max-w-2xl mx-auto flex flex-col items-center select-none bg-black p-0">
      {/* Control Header */}
      <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2 bg-black py-1 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
          <span className="font-mono text-stone-200 font-semibold tracking-wider uppercase">
            {stepNumber ? `Caída ${stepNumber} de 7 — Tabuleiro Dikenga` : 'Tabuleiro Oracular da Quimbanda'}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {Object.keys(customPositions).length > 0 && (
            <button
              onClick={() => setCustomPositions({})}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-950 hover:bg-zinc-900 text-purple-300 rounded-lg border border-purple-500/40 transition-colors font-medium text-[11px] cursor-pointer"
              title="Reorganizar peças na posição ritual padrão do tabuleiro"
            >
              <Move className="w-3.5 h-3.5 text-purple-400" />
              <span>Alinhar Peças</span>
            </button>
          )}

          <button
            onClick={() => setShowToolsPhotoModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-950 hover:bg-zinc-900 text-amber-300 rounded-lg border border-amber-500/40 transition-colors font-medium text-[11px] shadow-sm hover:scale-[1.02] cursor-pointer"
            title="Ver fotografia em alta resolução dos instrumentos sagrados consagrados (Tridente de Ferro Batido, Búzios e Pemba)"
          >
            <span>📸 Instrumentos Reais (Foto)</span>
          </button>

          <button
            onClick={() => setUsePhotoAltar(!usePhotoAltar)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-medium transition-all cursor-pointer ${
              usePhotoAltar
                ? 'bg-red-950/80 text-amber-300 border-red-500/60 ring-1 ring-red-500/40 shadow-sm'
                : 'bg-black hover:bg-zinc-900 text-stone-300 border-zinc-800'
            }`}
            title="Alternar entre Altar Real Fotográfico de Quimbanda e Veludo Preto"
          >
            <span>🕯️ {usePhotoAltar ? 'Altar Sagrado Real' : 'Pano de Veludo'}</span>
          </button>

          <button
            onClick={() => setShowCoinModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-black hover:bg-amber-950/40 text-amber-300 rounded-lg border border-amber-900/40 transition-colors font-medium text-[11px] cursor-pointer"
            title="Inspecionar ambos os lados da moeda (Cara vs Coroa)"
          >
            <span>🪙 Ver Moeda (2 Lados)</span>
          </button>

          <button
            onClick={() => {
              const newState = sfx.toggleCongoLoop((playing) => setIsCongoPlaying(playing));
              setIsCongoPlaying(newState);
              if (newState) {
                setSoundEnabled(true);
              }
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-medium transition-all cursor-pointer ${
              isCongoPlaying
                ? 'bg-amber-950/80 text-amber-300 border-amber-500/80 ring-1 ring-amber-500/40 animate-pulse'
                : 'bg-black hover:bg-red-950/40 text-stone-300 border-zinc-900'
            }`}
            title="Tocar Toque Congo de Ouro nos Atabaques (Rum, Rumpi, Lé e Gã)"
          >
            <span>🪘 {isCongoPlaying ? 'Toque Congo (Ativo)' : 'Toque Congo (Atabaque)'}</span>
          </button>

          <button
            onClick={() => {
              const nextEnabled = !soundEnabled;
              setSoundEnabled(nextEnabled);
              sfx.enabled = nextEnabled;
              if (!nextEnabled) {
                sfx.stopCongoLoop((playing) => setIsCongoPlaying(playing));
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-black hover:bg-zinc-900 text-stone-300 rounded-lg border border-zinc-900 transition-colors text-[11px] cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-500" /> : <VolumeX className="w-4 h-4 text-stone-500" />}
            <span className="font-medium hidden sm:inline">{soundEnabled ? 'Som Ativo' : 'Mudo'}</span>
          </button>

          {isInteractiveMode && (
            <button
              onClick={handleThrow}
              disabled={isThrowing}
              className={`flex items-center gap-2 px-4 py-2 font-bold rounded-xl shadow-lg border transition-colors cursor-pointer text-xs ${
                isStep7Locked
                  ? 'bg-amber-950/80 hover:bg-amber-900 text-amber-300 border-amber-500/60 shadow-amber-950/40'
                  : 'bg-red-950 hover:bg-red-900 active:bg-black text-stone-100 border-red-800/60 disabled:opacity-50'
              }`}
            >
              {isStep7Locked ? (
                <>
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  <span>🔒 7ª Caída Bloqueada</span>
                </>
              ) : (
                <>
                  <RotateCw className={`w-3.5 h-3.5 ${isThrowing ? 'animate-spin' : ''}`} />
                  <span>{isThrowing ? 'Lançando...' : 'Lançar Búzios e Moeda'}</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Interactive Guide Pill */}
      {isInteractiveMode && (
        <div className="w-full mb-3 px-3 py-1.5 rounded-xl bg-zinc-950/90 border border-zinc-800/80 flex items-center justify-center gap-2 text-[11px] text-stone-300 font-mono text-center">
          <Move className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>
            <strong className="text-amber-300">Tabuleiro Interativo:</strong> Arraste qualquer búzio, moeda ou tridente para movimentar • Clique na peça para virar, abrir/fechar ou girar
          </span>
        </div>
      )}

      {/* Pure Circular Black Board (No Square Container Behind) */}
      <div className="relative w-full aspect-square max-w-[500px] rounded-full bg-black shadow-[0_0_90px_rgba(0,0,0,1)] overflow-hidden border border-zinc-900/60 touch-none">
        {/* Dark Velvet Pano Background */}
        <div className="absolute inset-0 rounded-full bg-black pointer-events-none" />

        <svg
          ref={svgRef}
          viewBox="0 0 400 400"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full relative z-10 overflow-visible touch-none"
          onPointerMove={handleBoardPointerMove}
          onPointerUp={handleBoardPointerUp}
          onPointerCancel={handleBoardPointerUp}
          onPointerLeave={handleBoardPointerUp}
        >
          <defs>
            {/* Board Circle Clipping Path */}
            <clipPath id="boardCircle">
              <circle cx="200" cy="200" r="192" />
            </clipPath>

            {/* Dark Altar Vignette for High Contrast */}
            <radialGradient id="altarVignette" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#09090b" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#09090b" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.92" />
            </radialGradient>

            {/* Forged Iron Texture and Metallic Gradients */}
            <linearGradient id="forgedIronGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#52525b" />
              <stop offset="25%" stopColor="#27272a" />
              <stop offset="70%" stopColor="#18181b" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>

            <linearGradient id="forgedIronEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>

            {/* Natural Bone / Ivory Porcelain Cowrie Gradient */}
            <radialGradient id="cowriePorcelain" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="25%" stopColor="#fffdfa" />
              <stop offset="65%" stopColor="#f5ecd8" />
              <stop offset="90%" stopColor="#d9c29b" />
              <stop offset="100%" stopColor="#b3976c" />
            </radialGradient>

            <linearGradient id="cowrieRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ebdcc4" />
              <stop offset="50%" stopColor="#bca076" />
              <stop offset="100%" stopColor="#785934" />
            </linearGradient>

            <radialGradient id="cowrieBackDorsal" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="20%" stopColor="#fffaf0" />
              <stop offset="55%" stopColor="#edd8b8" />
              <stop offset="85%" stopColor="#cfb890" />
              <stop offset="100%" stopColor="#8f724d" />
            </radialGradient>

            {/* Dorsal Golden Ring of Cypraea moneta */}
            <linearGradient id="dorsalRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d97706" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#92400e" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#713f12" stopOpacity="0.8" />
            </linearGradient>

            {/* Obsidian Glass Gradient for Búzio Negro do Maioral */}
            <radialGradient id="maioralObsidian" cx="30%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#52525b" />
              <stop offset="25%" stopColor="#1c1917" />
              <stop offset="65%" stopColor="#09090b" />
              <stop offset="100%" stopColor="#000000" />
            </radialGradient>

            <linearGradient id="maioralEmberCore" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="40%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>

            {/* Consecrated Bead Spherical Gradients */}
            <radialGradient id="redBeadGrad" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#fca5a5" />
              <stop offset="35%" stopColor="#dc2626" />
              <stop offset="75%" stopColor="#991b1b" />
              <stop offset="100%" stopColor="#450a0a" />
            </radialGradient>

            <radialGradient id="blackBeadGrad" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#71717a" />
              <stop offset="35%" stopColor="#27272a" />
              <stop offset="75%" stopColor="#09090b" />
              <stop offset="100%" stopColor="#000000" />
            </radialGradient>

            {/* Antique Talisman Coin Gradients */}
            <linearGradient id="coinGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="30%" stopColor="#92400e" />
              <stop offset="70%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>

            <linearGradient id="coinFaceInner" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1c1917" />
              <stop offset="50%" stopColor="#0c0a09" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>

            {/* Dagger Steel Metallic Gradient */}
            <linearGradient id="steelBladeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="50%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>

            {/* Pemba Chalk Natural Rough Texture */}
            <filter id="pembaChalk" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            {/* Heavy Cast Shadow & Contact Shadow Filters */}
            <filter id="shadowBlur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.2" />
            </filter>

            <filter id="contactShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" />
            </filter>

            {/* Candlelight Glow Gradients */}
            <radialGradient id="candleGlowRed" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
              <stop offset="35%" stopColor="#dc2626" stopOpacity="0.4" />
              <stop offset="70%" stopColor="#991b1b" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="candleGlowGold" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
              <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.4" />
              <stop offset="70%" stopColor="#b45309" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="candleFlameRed" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="30%" stopColor="#ea580c" />
              <stop offset="70%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>

            <linearGradient id="candleFlameBlack" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#991b1b" />
              <stop offset="35%" stopColor="#ea580c" />
              <stop offset="70%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>

          {/* Deep Black Velvet Base Circle */}
          <circle cx="200" cy="200" r="192" fill="#000000" stroke="#18181b" strokeWidth="1.5" />

          {/* Photorealistic Authentic Quimbanda Altar Cloth Layer */}
          {usePhotoAltar && (
            <g clipPath="url(#boardCircle)" id="photorealistic-altar-layer">
              <image
                href="/quimbanda_altar_nobuzios.jpg?v=2"
                x="0"
                y="0"
                width="400"
                height="400"
                preserveAspectRatio="xMidYMid slice"
                opacity="0.88"
              />
              <circle cx="200" cy="200" r="192" fill="url(#altarVignette)" />
            </g>
          )}

          {/* Solemn Red & Black Bead Rim (Guia de Miçangas) */}
          <g id="guia-micangas">
            {Array.from({ length: 52 }).map((_, i) => {
              const angle = (i * 360) / 52;
              const rad = (angle * Math.PI) / 180;
              const r = 186;
              const cx = 200 + r * Math.cos(rad);
              const cy = 200 + r * Math.sin(rad);
              const isRed = i % 2 === 0;

              return (
                <g key={i}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r="3.4"
                    fill={isRed ? "url(#redBeadGrad)" : "url(#blackBeadGrad)"}
                    stroke={isRed ? "#7f1d1d" : "#18181b"}
                    strokeWidth="0.5"
                  />
                  {/* Bead glass specular reflection dot */}
                  <circle
                    cx={cx - 1}
                    cy={cy - 1}
                    r="0.8"
                    fill="#ffffff"
                    opacity={isRed ? "0.6" : "0.35"}
                  />
                </g>
              );
            })}
          </g>

          {/* PONTO RISCADO EM PEMBA BRANCA */}
          <g id="ponto-pemba">
            {/* Concentric White Chalk Circles */}
            <circle cx="200" cy="200" r="132" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.45" strokeDasharray="5 3" filter="url(#pembaChalk)" pointerEvents="none" />
            <circle cx="200" cy="200" r="42" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.45" filter="url(#pembaChalk)" pointerEvents="none" />

            {/* 7-Pointed Star (Heptagram) Lines in Pemba White */}
            {(() => {
              const starPoints: { x: number; y: number }[] = [];
              for (let i = 0; i < 7; i++) {
                const angle = ((i * 360) / 7 - 90) * (Math.PI / 180);
                starPoints.push({
                  x: 200 + 130 * Math.cos(angle),
                  y: 200 + 130 * Math.sin(angle)
                });
              }

              const pathOrder = [0, 3, 6, 2, 5, 1, 4, 0];
              const d = pathOrder.map((ptIdx, idx) => {
                const pt = starPoints[ptIdx];
                return `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`;
              }).join(' ');

              return (
                <path
                  d={d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#pembaChalk)"
                  opacity="0.85"
                  pointerEvents="none"
                />
              );
            })()}

            {/* 7 Kingdom Sector Nodes around Pemba Star (Clickable to aim Trident!) */}
            {kingdomSectors.map((k, idx) => {
              // Counter-clockwise angle starting at top (-90 deg)
              const angle = (-90 - (idx * 360) / 7) * (Math.PI / 180);
              const cx = 200 + 144 * Math.cos(angle);
              const cy = 200 + 144 * Math.sin(angle);

              const is1stKingdom = activeCast?.openCowries === k.id;
              const is2ndKingdom = activeCast?.tridentDirection === k.id;

              return (
                <g 
                  key={k.id} 
                  transform={`translate(${cx}, ${cy})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSetTridentDirection(k.id);
                  }}
                  className="cursor-pointer group"
                  title={`Reino ${k.id}: ${k.label} (Clique para apontar o Tridente para este Reino)`}
                >
                  {/* Stable invisible hit area so touch/click never misses or jitters */}
                  <circle r="22" fill="transparent" />

                  {/* Outer glow ring when active or hovered (no CSS transform on SVG <g>) */}
                  <circle
                    r="19"
                    fill="none"
                    stroke={is1stKingdom ? "#f43f5e" : is2ndKingdom ? "#f59e0b" : "#fbbf24"}
                    strokeWidth="1.5"
                    strokeDasharray={is2ndKingdom ? "3 2" : undefined}
                    className={
                      is1stKingdom || is2ndKingdom
                        ? "opacity-90 transition-opacity duration-200"
                        : "opacity-0 group-hover:opacity-60 transition-opacity duration-200"
                    }
                  />

                  <circle
                    r="15"
                    fill={is1stKingdom ? "#881337" : (is2ndKingdom ? "#78350f" : "#09090b")}
                    stroke={is1stKingdom ? "#fecdd3" : (is2ndKingdom ? "#fef08a" : "#3f3f46")}
                    strokeWidth="2"
                    className="transition-colors duration-200 group-hover:stroke-amber-400"
                  />

                  <svg width="22" height="22" viewBox="0 0 40 40" x="-11" y="-11" className="text-white overflow-visible pointer-events-none">
                    {renderKingdomDataSymbol(k.key, 2)}
                  </svg>
                </g>
              );
            })}
          </g>

          {/* VELAS CONSAGRADAS NO TOPO DO ALTAR (ILUMINAÇÃO RITUAL DE QUIMBANDA) */}
          <g id="velas-sagrada-quimbanda" pointerEvents="none">
            {/* Vela Vermelha de Exu (Esquerda) */}
            <g transform="translate(46, 46)">
              <circle cx="0" cy="-10" r="42" fill="url(#candleGlowRed)" opacity="0.5" />
              <rect x="-4.5" y="0" width="9" height="26" rx="2" fill="#991b1b" stroke="#7f1d1d" strokeWidth="0.8" />
              <path d="M -4.5,2 Q 0,4.5 4.5,2" stroke="#f87171" strokeWidth="0.8" fill="none" opacity="0.6" />
              <path d="M 2.5,0 Q 4.5,9 2.5,14" stroke="#7f1d1d" strokeWidth="1.2" fill="none" />
              <line x1="0" y1="0" x2="0" y2="-4" stroke="#18181b" strokeWidth="1.2" />
              <path d="M 0,-15 C 3,-10.5 3.5,-5 0,-4 C -3.5,-5 -3,-10.5 0,-15 Z" fill="url(#candleFlameRed)" className="animate-pulse" />
              <circle cx="0" cy="-6.5" r="1.6" fill="#ffffff" opacity="0.9" />
            </g>

            {/* Vela Preta de Pombagira (Direita) */}
            <g transform="translate(354, 46)">
              <circle cx="0" cy="-10" r="42" fill="url(#candleGlowGold)" opacity="0.45" />
              <rect x="-4.5" y="0" width="9" height="26" rx="2" fill="#18181b" stroke="#09090b" strokeWidth="0.8" />
              <path d="M -4.5,2 Q 0,4.5 4.5,2" stroke="#52525b" strokeWidth="0.8" fill="none" opacity="0.6" />
              <line x1="0" y1="0" x2="0" y2="-4" stroke="#09090b" strokeWidth="1.2" />
              <path d="M 0,-15 C 3,-10.5 3.5,-5 0,-4 C -3.5,-5 -3,-10.5 0,-15 Z" fill="url(#candleFlameBlack)" className="animate-pulse" />
              <circle cx="0" cy="-6.5" r="1.6" fill="#ffffff" opacity="0.9" />
            </g>
          </g>

          {/* FIRMAÇÃO FIXA À ESQUERDA: BÚZIO GRANDE CONSAGRADO (COLUNA DA ESQUERDA / POMBAGIRA) */}
          <g
            id="firmacao-buzio-esquerda"
            transform="translate(24, 200) rotate(-12)"
            pointerEvents="none"
            title="Búzio Grande Africano de Assentamento (Coluna Receptiva / Pombagira)"
          >
            {/* Deep Contact Shadow */}
            <path
              d="M 0,-22 C 6,-22 13,-18 15,-10 C 17,-2 16,8 14,16 C 11,23 5,26 0,26 C -5,26 -11,23 -14,16 C -16,8 -17,-2 -15,-10 C -13,-18 -6,-22 0,-22 Z"
              fill="#000000"
              opacity="0.9"
              transform="translate(3, 4.5)"
              filter="url(#contactShadow)"
            />
            {/* Porcelain Outer Shell */}
            <path
              d="M 0,-22 C 6,-22 13,-18 15,-10 C 17,-2 16,8 14,16 C 11,23 5,26 0,26 C -5,26 -11,23 -14,16 C -16,8 -17,-2 -15,-10 C -13,-18 -6,-22 0,-22 Z"
              fill="url(#cowriePorcelain)"
              stroke="#92400e"
              strokeWidth="1.2"
            />
            {/* Thickened calcified lips */}
            <path d="M -5,-18 C -9,-9 -10,6 -5,21" stroke="#bca076" strokeWidth="2.5" fill="none" opacity="0.8" />
            <path d="M 5,-18 C 9,-9 10,6 5,21" stroke="#bca076" strokeWidth="2.5" fill="none" opacity="0.8" />
            {/* Deep dark longitudinal slit */}
            <path d="M 0,-16 C 2,-8 2.5,7 0,18 C -2.5,7 -2,-8 0,-16 Z" fill="#1c0d05" />
            {/* Sculpted teeth */}
            <g stroke="#fffaf0" strokeWidth="1.3" strokeLinecap="round">
              <line x1="-7" y1="-12" x2="-2" y2="-12" />
              <line x1="-7.5" y1="-7" x2="-2" y2="-7" />
              <line x1="-8" y1="-2" x2="-2" y2="-2" />
              <line x1="-8" y1="3" x2="-2" y2="3" />
              <line x1="-7.5" y1="8" x2="-2" y2="8" />
              <line x1="-7" y1="13" x2="-2" y2="13" />

              <line x1="2" y1="-12" x2="7" y2="-12" />
              <line x1="2" y1="-7" x2="7.5" y2="-7" />
              <line x1="2" y1="-2" x2="8" y2="-2" />
              <line x1="2" y1="3" x2="8" y2="3" />
              <line x1="2" y1="8" x2="7.5" y2="8" />
              <line x1="2" y1="13" x2="7" y2="13" />
            </g>
            {/* Candlelight specular reflection */}
            <ellipse cx="-6" cy="-2" rx="1.5" ry="9" fill="#ffffff" opacity="0.65" />
          </g>

          {/* FIRMAÇÃO FIXA À DIREITA: PUNHAL DE AÇO RITUAL (COLUNA DA DIREITA / EXU) */}
          <g
            id="firmacao-punhal-direita"
            transform="translate(376, 200) rotate(12)"
            pointerEvents="none"
            title="Punhal Sagrado de Aço Carbono (Coluna Ativa / Exu)"
          >
            {/* Dagger Cast Shadow */}
            <path d="M0,-28 L7,-6 L3,20 L0,28 L-3,20 L-7,-6 Z" fill="#000000" opacity="0.9" transform="translate(3.5, 4.5)" filter="url(#contactShadow)" />
            {/* Dagger Steel Blade */}
            <path d="M0,-28 L6,-6 L2.8,20 L0,26 L-2.8,20 L-6,-6 Z" fill="url(#steelBladeGrad)" stroke="#1e293b" strokeWidth="1" />
            {/* Center fuller / blood groove */}
            <line x1="0" y1="-24" x2="0" y2="18" stroke="#090d16" strokeWidth="1.2" opacity="0.85" />
            <line x1="-0.6" y1="-23" x2="-0.6" y2="17" stroke="#ffffff" strokeWidth="0.6" opacity="0.6" />
            {/* Guard / Crossbar with brass finish */}
            <rect x="-10" y="-7" width="20" height="3.8" rx="1.2" fill="#ca8a04" stroke="#713f12" strokeWidth="0.8" />
            <circle cx="-9" cy="-5" r="1.5" fill="#fef08a" />
            <circle cx="9" cy="-5" r="1.5" fill="#fef08a" />
            {/* Buffalo Horn Grip */}
            <rect x="-3" y="-17" width="6" height="10" rx="1" fill="#18181b" stroke="#3f3f46" strokeWidth="0.8" />
            <line x1="-3" y1="-14" x2="3" y2="-14" stroke="#ca8a04" strokeWidth="0.8" />
            <line x1="-3" y1="-10" x2="3" y2="-10" stroke="#ca8a04" strokeWidth="0.8" />
            {/* Brass Pommel */}
            <circle cx="0" cy="-19" r="3.5" fill="#ca8a04" stroke="#713f12" strokeWidth="0.8" />
            <circle cx="-1" cy="-20" r="1" fill="#fef08a" opacity="0.75" />
          </g>

          {/* DYNAMIC RITUAL THROWING RESULTS WITH SMOOTH ANIMATIONS */}
          {activeCast && (
            <g id="dynamic-cast-results">
              {/* TRIDENTE DE FERRO FORJADO AUTÊNTICO DE QUIMBANDA */}
              {(() => {
                const targetAngle = -90 - ((activeCast.tridentDirection - 1) * 360) / 7;
                const rad = (targetAngle * Math.PI) / 180;
                const customTrident = customPositions['trident'];
                // Position trident piece pointing directly to target kingdom (or custom dragged position)
                const posX = customTrident ? customTrident.x : 200 + 58 * Math.cos(rad);
                const posY = customTrident ? customTrident.y : 200 + 58 * Math.sin(rad);
                const isDraggingTrident = draggingId === 'trident';

                return (
                  <motion.g
                    key="trident-piece"
                    id="trident-small-piece"
                    initial={false}
                    animate={{
                      scale: isDraggingTrident ? 1.35 : 1.25,
                      opacity: 1,
                      x: posX,
                      y: posY,
                      rotate: targetAngle + 90
                    }}
                    transition={
                      isDraggingTrident
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 220, damping: 24 }
                    }
                    onPointerDown={(e) => handlePiecePointerDown(e, 'trident', posX, posY)}
                    className="cursor-grab active:cursor-grabbing"
                    title="Ponteiro / Tridente de Ferro Forjado de Exu (Clique para girar ou arraste pelo tabuleiro)"
                  >
                    {/* Invisible hit area for easy grabbing/clicking */}
                    <circle cx="0" cy="-6" r="30" fill="transparent" />
                    {/* Fiery Forge Glow & Heavy Cast Shadow */}
                    <circle cx="0" cy="0" r="28" fill="#dc2626" opacity="0.32" filter="blur(9px)" pointerEvents="none" />

                    {/* Dimensional Drop Shadow of Forged Heavy Metal */}
                    <g opacity="0.95" transform="translate(3.5, 4.5)" filter="url(#shadowBlur)">
                      <circle cx="0" cy="22" r="5" fill="#000" />
                      <rect x="-2.5" y="-12" width="5" height="34" rx="2" fill="#000" />
                      <rect x="-17" y="2" width="34" height="4.5" rx="2" fill="#000" />
                      <path d="M -16,-8 C -16,1 0,4 0,4 C 0,4 16,1 16,-8" stroke="#000" strokeWidth="4.5" fill="none" />
                      <path d="M -16,-8 L -16,-20 L -21.5,-17 L -16,-32 L -10.5,-17 L -16,-20" fill="#000" />
                      <path d="M 0,-12 L 0,-24 L -8,-22 L 0,-39 L 8,-22 L 0,-24" fill="#000" />
                      <path d="M 16,-8 L 16,-20 L 10.5,-17 L 16,-32 L 21.5,-17 L 16,-20" fill="#000" />
                    </g>

                    {/* Authentic Hand-Forged Wrought Iron Trident Body */}
                    <g id="forged-quimbanda-trident">
                      {/* Smoldering Red Furnace Core Glow */}
                      <line x1="0" y1="20" x2="0" y2="-30" stroke="#ef4444" strokeWidth="1.6" opacity="0.5" />

                      {/* Base Forged Iron Ring (Argola de Ferro Maciço) */}
                      <circle cx="0" cy="22" r="5" fill="url(#forgedIronGrad)" stroke="#09090b" strokeWidth="1" />
                      <circle cx="0" cy="22" r="2.2" fill="#000000" />
                      <circle cx="0" cy="22" r="5" fill="none" stroke="url(#forgedIronEdge)" strokeWidth="0.8" opacity="0.7" />

                      {/* Main Shaft (Haste de Ferro Batido) */}
                      <path d="M -2.2,20 L -2,-12 L 2,-12 L 2.2,20 Z" fill="url(#forgedIronGrad)" stroke="#09090b" strokeWidth="0.8" />
                      <line x1="-0.6" y1="19" x2="-0.6" y2="-12" stroke="url(#forgedIronEdge)" strokeWidth="1.1" opacity="0.85" />
                      <line x1="0.7" y1="19" x2="0.7" y2="-12" stroke="#09090b" strokeWidth="0.8" opacity="0.9" />

                      {/* Crossbar (Travessa Forjada com Batentes e Pontas de Flecha) */}
                      <path d="M -16,1.8 L 16,1.8 L 16,6.2 L -16,6.2 Z" fill="url(#forgedIronGrad)" stroke="#09090b" strokeWidth="0.8" />
                      <line x1="-15" y1="2.5" x2="15" y2="2.5" stroke="url(#forgedIronEdge)" strokeWidth="0.9" opacity="0.85" />
                      <polygon points="-16,4 -23,-0.5 -21,4 -23,8.5" fill="url(#forgedIronGrad)" stroke="#09090b" strokeWidth="0.8" />
                      <polygon points="16,4 23,-0.5 21,4 23,8.5" fill="url(#forgedIronGrad)" stroke="#09090b" strokeWidth="0.8" />

                      {/* Curved Base Horns (Garras Forjadas em Curva Viva) */}
                      <path
                        d="M -16,-8 C -16,1 0,4 0,4 C 0,4 16,1 16,-8"
                        stroke="url(#forgedIronGrad)"
                        strokeWidth="3.8"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <path
                        d="M -16,-8 C -16,1 0,4 0,4 C 0,4 16,1 16,-8"
                        stroke="url(#forgedIronEdge)"
                        strokeWidth="1.2"
                        fill="none"
                        strokeLinecap="round"
                        opacity="0.75"
                      />

                      {/* Left Horn & Barbed Spearhead */}
                      <line x1="-16" y1="-8" x2="-16" y2="-19" stroke="url(#forgedIronGrad)" strokeWidth="3.2" strokeLinecap="round" />
                      <line x1="-16.8" y1="-8" x2="-16.8" y2="-19" stroke="url(#forgedIronEdge)" strokeWidth="0.9" opacity="0.8" />
                      <path d="M -16,-32 L -21.5,-19 L -17,-21 L -16,-17 L -15,-21 L -10.5,-19 Z" fill="url(#forgedIronGrad)" stroke="#09090b" strokeWidth="0.9" />
                      <line x1="-16" y1="-31" x2="-16" y2="-19" stroke="url(#forgedIronEdge)" strokeWidth="1" opacity="0.9" />

                      {/* Center Lance Blade (Lança Central Maior com Espinha de Forja) */}
                      <line x1="0" y1="-12" x2="0" y2="-24" stroke="url(#forgedIronGrad)" strokeWidth="4" strokeLinecap="round" />
                      <line x1="-0.8" y1="-12" x2="-0.8" y2="-24" stroke="url(#forgedIronEdge)" strokeWidth="1.2" opacity="0.85" />
                      <path d="M 0,-39 L -8,-23 L -2.5,-25 L 0,-21 L 2.5,-25 L 8,-23 Z" fill="url(#forgedIronGrad)" stroke="#09090b" strokeWidth="1" />
                      <line x1="0" y1="-38" x2="0" y2="-23" stroke="#e2e8f0" strokeWidth="1.2" opacity="0.95" />
                      <line x1="0.8" y1="-37" x2="0.8" y2="-23" stroke="#09090b" strokeWidth="0.8" opacity="0.9" />

                      {/* Right Horn & Barbed Spearhead */}
                      <line x1="16" y1="-8" x2="16" y2="-19" stroke="url(#forgedIronGrad)" strokeWidth="3.2" strokeLinecap="round" />
                      <line x1="15.2" y1="-8" x2="15.2" y2="-19" stroke="url(#forgedIronEdge)" strokeWidth="0.9" opacity="0.8" />
                      <path d="M 16,-32 L 10.5,-19 L 15,-21 L 16,-17 L 17,-21 L 21.5,-19 Z" fill="url(#forgedIronGrad)" stroke="#09090b" strokeWidth="0.9" />
                      <line x1="16" y1="-31" x2="16" y2="-19" stroke="url(#forgedIronEdge)" strokeWidth="1" opacity="0.9" />
                    </g>
                  </motion.g>
                );
              })()}

              {/* 8 BÚZIOS (7 Búzios Brancos Naturais + 1 Búzio Negro do Maioral) */}
              {shellPositions.map((pos) => {
                const isBlack = pos.isBlack;
                const pieceKey = `shell-${pos.id}`;
                const isDraggingShell = draggingId === pieceKey;

                return (
                  <motion.g
                    key={pieceKey}
                    initial={false}
                    animate={{
                      scale: isDraggingShell ? 1.32 : 1.18,
                      opacity: 1,
                      x: pos.x,
                      y: pos.y,
                      rotate: pos.rot
                    }}
                    transition={
                      isDraggingShell
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 240, damping: 24 }
                    }
                    onPointerDown={(e) => handlePiecePointerDown(e, pieceKey, pos.x, pos.y)}
                    className="cursor-grab active:cursor-grabbing"
                    title={isBlack 
                      ? `Búzio Negro do Maioral: ${pos.isOpen ? 'Aberto (+) Concordância' : 'Fechado (−) Alerta'} (Clique para alternar ou arraste)`
                      : `Búzio Branco ${pos.id + 1} (${pos.isOpen ? 'Aberto' : 'Fechado'}) — Clique para abrir/fechar ou arraste`
                    }
                  >
                    {/* Invisible hit area so clicking/dragging a shell is effortless */}
                    <circle cx="0" cy="0" r="18" fill="transparent" />
                    {/* Deep Shell Ambient Shadow */}
                    <path
                      d="M 0,-14.5 C 3.5,-14.5 6.8,-12 8,-7 C 9,-1.5 8.8,4.5 7.6,9.5 C 6.2,14 3.5,15.8 0,15.8 C -3.5,15.8 -6.2,14 -7.6,9.5 C -8.8,4.5 -9,-1.5 -8,-7 C -6.8,-12 -3.5,-14.5 0,-14.5 Z"
                      fill="#000000"
                      opacity="0.88"
                      transform="translate(2.5, 3.8)"
                      filter="url(#contactShadow)"
                    />

                    {/* Realistic Natural Cowrie Shell Anatomy */}
                    <g>
                      {/* Outer Porcelain Silhouette & Rim */}
                      <path
                        d="M 0,-14.5 C 3.5,-14.5 6.8,-12 8,-7 C 9,-1.5 8.8,4.5 7.6,9.5 C 6.2,14 3.5,15.8 0,15.8 C -3.5,15.8 -6.2,14 -7.6,9.5 C -8.8,4.5 -9,-1.5 -8,-7 C -6.8,-12 -3.5,-14.5 0,-14.5 Z"
                        fill={isBlack ? "url(#maioralObsidian)" : (pos.isOpen ? "url(#cowriePorcelain)" : "url(#cowrieBackDorsal)")}
                        stroke={isBlack ? (pos.isOpen ? "#dc2626" : "#27272a") : "url(#cowrieRimGrad)"}
                        strokeWidth="1.2"
                      />

                      {pos.isOpen ? (
                        /* ABERTO (VENTRAL): Lábios espessados, fenda profunda e dentes calcificados reais */
                        <g>
                          {/* Lábios laterais espessados com chanfro de porcelana */}
                          <path d="M -3,-12 C -5.5,-6 -6,4 -3,13" stroke={isBlack ? "#3f3f46" : "#e2d2b5"} strokeWidth="1.8" fill="none" opacity="0.75" />
                          <path d="M 3,-12 C 5.5,-6 6,4 3,13" stroke={isBlack ? "#3f3f46" : "#e2d2b5"} strokeWidth="1.8" fill="none" opacity="0.75" />

                          {/* Cavidade central da fenda (profundidade escura) */}
                          <path
                            d="M 0,-10 C 1,-5 1.2,4 0,10.5 C -1.2,4 -1,-5 0,-10 Z"
                            fill={isBlack ? "url(#maioralEmberCore)" : "#1c0d05"}
                          />

                          {/* Dentículos anatômicos transversais esculpidos */}
                          <g strokeLinecap="round">
                            {/* Esquerda */}
                            <line x1="-4.2" y1="-8" x2="-1.2" y2="-8" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.1" />
                            <line x1="-4.5" y1="-5" x2="-1.2" y2="-5" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.2" />
                            <line x1="-4.8" y1="-2" x2="-1.2" y2="-2" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.2" />
                            <line x1="-4.8" y1="1.5" x2="-1.2" y2="1.5" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.2" />
                            <line x1="-4.5" y1="5" x2="-1.2" y2="5" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.2" />
                            <line x1="-4" y1="8.5" x2="-1.2" y2="8.5" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.1" />

                            {/* Direita */}
                            <line x1="1.2" y1="-8" x2="4.2" y2="-8" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.1" />
                            <line x1="1.2" y1="-5" x2="4.5" y2="-5" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.2" />
                            <line x1="1.2" y1="-2" x2="4.8" y2="-2" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.2" />
                            <line x1="1.2" y1="1.5" x2="4.8" y2="1.5" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.2" />
                            <line x1="1.2" y1="5" x2="4.5" y2="5" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.2" />
                            <line x1="1.2" y1="8.5" x2="4" y2="8.5" stroke={isBlack ? "#f87171" : "#fff8ed"} strokeWidth="1.1" />

                            {/* Sombras nos sulcos entre os dentes */}
                            <line x1="-4.6" y1="-3.5" x2="-1.2" y2="-3.5" stroke={isBlack ? "#000" : "#7c552b"} strokeWidth="0.6" opacity="0.7" />
                            <line x1="1.2" y1="-3.5" x2="4.6" y2="-3.5" stroke={isBlack ? "#000" : "#7c552b"} strokeWidth="0.6" opacity="0.7" />
                            <line x1="-4.6" y1="3.2" x2="-1.2" y2="3.2" stroke={isBlack ? "#000" : "#7c552b"} strokeWidth="0.6" opacity="0.7" />
                            <line x1="1.2" y1="3.2" x2="4.6" y2="3.2" stroke={isBlack ? "#000" : "#7c552b"} strokeWidth="0.6" opacity="0.7" />
                          </g>

                          {/* Brilho especular curvo de porcelana vitrificada */}
                          <ellipse cx="-4.5" cy="0" rx="1.2" ry="6" fill="#ffffff" opacity={isBlack ? "0.2" : "0.7"} />
                          <ellipse cx="4.5" cy="1" rx="0.9" ry="5" fill="#ffffff" opacity={isBlack ? "0.15" : "0.55"} />
                        </g>
                      ) : (
                        /* FECHADO (DORSAL): Dorso convexo de porcelana com anel sagrado de ouro/âmbar */
                        <g>
                          {/* Anel sagrado dourado/âmbar característico do Cypraea moneta */}
                          <ellipse cx="0" cy="-0.5" rx="5.2" ry="8.5" fill="none" stroke={isBlack ? "#3f3f46" : "url(#dorsalRingGrad)"} strokeWidth="2.2" opacity={isBlack ? "0.3" : "0.85"} />

                          {/* Brilho dorsal convexo refletindo a chama da vela */}
                          <ellipse cx="-2" cy="-2.5" rx="3.5" ry="6.5" fill="#ffffff" opacity={isBlack ? "0.22" : "0.65"} />

                          {/* Linhas orgânicas naturais de crescimento de concha */}
                          <path d="M -4.5,-4 Q 0,-7 4.5,-4" stroke={isBlack ? "#27272a" : "#bfa682"} strokeWidth="0.8" fill="none" opacity="0.5" />
                          <path d="M -5.2,1.5 Q 0,-2 5.2,1.5" stroke={isBlack ? "#27272a" : "#bfa682"} strokeWidth="0.8" fill="none" opacity="0.5" />

                          {/* Ápice espiralado posterior calcificado */}
                          <circle cx="0" cy="-11.5" r="1.4" fill={isBlack ? "#18181b" : "#9a7d55"} stroke={isBlack ? "#09090b" : "#edd7ba"} strokeWidth="0.5" />
                        </g>
                      )}

                      {/* Búzio Negro do Maioral aberto: Fogo sagrado do Maioral */}
                      {isBlack && pos.isOpen && (
                        <>
                          <circle cx="0" cy="0" r="18" fill="#ef4444" opacity="0.32" filter="blur(6px)" pointerEvents="none" />
                          <circle cx="0" cy="0" r="10" fill="#f59e0b" opacity="0.25" filter="blur(3px)" pointerEvents="none" />
                        </>
                      )}
                    </g>
                  </motion.g>
                );
              })}

              {/* MOEDA RITUAL REALISTA DE DOIS LADOS (CARA = TRIDENTE RETO / COROA = TRIDENTE CURVO) */}
              {(() => {
                const customCoin = customPositions['coin'];
                const coinX = customCoin ? customCoin.x : 200;
                const coinY = customCoin ? customCoin.y : 200;
                const isDraggingCoin = draggingId === 'coin';

                return (
                  <motion.g
                    key="coin-landing"
                    id="item-moeda-landing"
                    initial={false}
                    animate={{
                      scale: isDraggingCoin ? 1.15 : 1,
                      opacity: 1,
                      rotate: 0,
                      x: coinX,
                      y: coinY
                    }}
                    transition={
                      isDraggingCoin
                        ? { duration: 0 }
                        : { duration: 0.35, type: "spring", stiffness: 220, damping: 22 }
                    }
                    onPointerDown={(e) => handlePiecePointerDown(e, 'coin', coinX, coinY)}
                    className="cursor-grab active:cursor-grabbing"
                    title={`Moeda de Testemunha: ${isCoinSpiritual(activeCast.coin) ? 'CARA (Espiritual)' : 'COROA (Material)'} (Clique para virar ou arraste)`}
                  >
                    {/* Coin Shadow */}
                    <circle r="22" fill="#000" opacity="0.85" transform="translate(2,3)" />

                    {/* Coin Gold Outer Rim */}
                    <circle r="22" fill="url(#coinGoldRim)" stroke="#451a03" strokeWidth="1.5" />

                    {/* Coin Beaded Outer Ring */}
                    <circle r="19.5" fill="none" stroke="#fef08a" strokeWidth="0.8" strokeDasharray="2 1.5" opacity="0.8" />

                    {/* Coin Inner Face */}
                    <circle r="17.5" fill="url(#coinFaceInner)" stroke="#ca8a04" strokeWidth="0.8" />

                    {/* ENGRAVED TRIDENT SYMBOL & TEXT IN CENTER */}
                    {isCoinSpiritual(activeCast.coin) ? (
                      /* CARA: TRIDENTE RETO (EXU / ESPIRITUAL / HOMEM) */
                      <g id="coin-face-cara">
                        {/* Engraved Rim Text */}
                        <text y="-10" textAnchor="middle" dominantBaseline="central" fill="#fef08a" fontSize="3" fontWeight="bold" fontFamily="serif" letterSpacing="0.5">
                          CARA
                        </text>
                        <text y="12" textAnchor="middle" dominantBaseline="central" fill="#eab308" fontSize="2.2" fontWeight="bold" letterSpacing="0.3">
                          ESPIRITUAL
                        </text>

                        {/* Engraved Straight Trident */}
                        <line x1="0" y1="5.5" x2="0" y2="-4" stroke="#fef08a" strokeWidth="1.2" strokeLinecap="round" />
                        <line x1="-3.5" y1="-1" x2="3.5" y2="-1" stroke="#fef08a" strokeWidth="1" strokeLinecap="round" />
                        <line x1="-3.5" y1="-1" x2="-3.5" y2="-4.5" stroke="#fef08a" strokeWidth="1" strokeLinecap="round" />
                        <line x1="3.5" y1="-1" x2="3.5" y2="-4.5" stroke="#fef08a" strokeWidth="1" strokeLinecap="round" />
                        
                        {/* Arrow Tips */}
                        <path d="M-4.5,-4.2 L-3.5,-6.5 L-2.5,-4.2 Z" fill="#fef08a" />
                        <path d="M-1,-4.5 L0,-7 L1,-4.5 Z" fill="#fef08a" />
                        <path d="M2.5,-4.2 L3.5,-6.5 L4.5,-4.2 Z" fill="#fef08a" />
                      </g>
                    ) : (
                      /* COROA: TRIDENTE CURVO (POMBOGIRA / MATERIAL / MULHER) */
                      <g id="coin-face-coroa">
                        {/* Engraved Rim Text */}
                        <text y="-10" textAnchor="middle" dominantBaseline="central" fill="#fda4af" fontSize="3" fontWeight="bold" fontFamily="serif" letterSpacing="0.5">
                          COROA
                        </text>
                        <text y="12" textAnchor="middle" dominantBaseline="central" fill="#f43f5e" fontSize="2.2" fontWeight="bold" letterSpacing="0.3">
                          MATERIAL
                        </text>

                        {/* Engraved Curved Trident */}
                        <line x1="0" y1="5.5" x2="0" y2="-4" stroke="#f43f5e" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M-3.8,-1 C-3.8,3.2 3.8,3.2 3.8,-1" stroke="#f43f5e" strokeWidth="1" fill="none" strokeLinecap="round" />
                        <line x1="-3.8" y1="-1" x2="-3.8" y2="-4.5" stroke="#f43f5e" strokeWidth="1" strokeLinecap="round" />
                        <line x1="3.8" y1="-1" x2="3.8" y2="-4.5" stroke="#f43f5e" strokeWidth="1" strokeLinecap="round" />

                        {/* Arrow Tips */}
                        <path d="M-4.8,-4.2 L-3.8,-6.5 L-2.8,-4.2 Z" fill="#f43f5e" />
                        <path d="M-1,-4.5 L0,-7 L1,-4.5 Z" fill="#f43f5e" />
                        <path d="M2.8,-4.2 L3.8,-6.5 L4.8,-4.2 Z" fill="#f43f5e" />
                      </g>
                    )}
                  </motion.g>
                );
              })()}
            </g>
          )}

          {/* Throwing Overlay */}
          {isThrowing && (
            <g transform="translate(200, 200)">
              <circle r="38" fill="#000000" stroke="#881337" strokeWidth="2" opacity="0.95" />
              <text y="4" textAnchor="middle" dominantBaseline="central" fill="#fef3c7" fontSize="10" fontWeight="bold" fontFamily="serif">
                Lançando...
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Structured Summary Breakdown of Cast Result */}
      {activeCast && !isThrowing && (
        <div className="mt-4 w-full bg-black border border-zinc-900 rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs shadow-2xl">
          <div 
            className="bg-black p-3 rounded-xl border border-zinc-900 hover:border-red-500/50 cursor-pointer transition-colors"
            onClick={() => {
              if (activeCast) {
                const nextOpen = (activeCast.openCowries % 7) + 1;
                const updated: CastResult = { ...activeCast, openCowries: nextOpen };
                setInternalCast(updated);
                if (soundEnabled) sfx.playShells();
                if (onUpdateCast) onUpdateCast(updated);
              }
            }}
            title="Clique para alternar o número de Búzios Brancos Abertos (1 a 7)"
          >
            <span className="text-stone-400 block mb-0.5 font-medium">1º Reino (Búzios Brancos)</span>
            <span className="text-red-400 font-bold text-sm block">{activeCast.openCowries} de 7 Abertos</span>
            <span className="text-[11px] text-stone-300 block font-serif truncate mt-0.5">
              {rulingKingdomData?.name}
            </span>
          </div>

          <div 
            className="bg-black p-3 rounded-xl border border-zinc-900 hover:border-emerald-500/50 cursor-pointer transition-colors"
            onClick={handleToggleMaioral}
            title="Clique para alternar o Búzio Negro do Maioral (+ / -)"
          >
            <span className="text-stone-400 block mb-0.5 font-medium">Búzio Negro (Maioral)</span>
            <span className={`font-bold text-sm block ${activeCast.maioral === 'positive' ? 'text-emerald-400' : 'text-rose-400'}`}>
              {activeCast.maioral === 'positive' ? 'Aberto (+) Concordância' : 'Fechado (−) Alerta'}
            </span>
            <span className="text-[11px] text-stone-300 block mt-0.5">
              {activeCast.maioral === 'positive' ? 'Luz / Expansão' : 'Alerta / Bloqueio'}
            </span>
          </div>

          <div 
            className="bg-black p-3 rounded-xl border border-zinc-900 cursor-pointer hover:border-amber-500/50 transition-colors" 
            onClick={handleToggleCoin}
            title="Clique para virar a Moeda de Testemunha (Cara / Coroa)"
          >
            <span className="text-stone-400 block mb-0.5 font-medium">Moeda de Testemunha</span>
            <span className="text-amber-300 font-bold text-sm block">
              {isCoinSpiritual(activeCast.coin) ? 'CARA (Espiritual)' : 'COROA (Material)'}
            </span>
            <span className="text-[11px] text-stone-300 block mt-0.5">
              {isCoinSpiritual(activeCast.coin) ? 'Campo Espiritual (Ku-Mpemba)' : 'Campo Material (Ku-Nseke)'}
            </span>
          </div>

          <div 
            className="bg-black p-3 rounded-xl border border-zinc-900 hover:border-amber-500/50 cursor-pointer transition-colors"
            onClick={handleCycleTrident}
            title="Clique para girar o Tridente Único para o próximo Reino (1 a 7)"
          >
            <span className="text-stone-400 block mb-0.5 font-medium">Tridente Único (2º Reino & Polaridade)</span>
            <span className="text-amber-400 font-bold text-sm block">
              Reino {activeCast.tridentDirection} ({oracleKingdoms[activeCast.tridentDirection]?.name ? getKingdomShortName(oracleKingdoms[activeCast.tridentDirection].name) : 'Reino'})
            </span>
            <span className={`text-[10px] block font-semibold mt-0.5 ${tridentPolarity?.color}`}>
              {tridentPolarity?.text}
            </span>
          </div>
        </div>
      )}

      {/* DUAL-SIDED COIN INSPECTION MODAL */}
      <AnimatePresence>
        {showCoinModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setShowCoinModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-black border border-amber-900/40 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between border-b border-zinc-900 pb-3">
                <div>
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block">Classificador de Instância</span>
                  <h3 className="text-xl font-serif text-stone-100 flex items-center gap-2 font-semibold">
                    <span>🪙 Moeda Ritual de Dois Lados</span>
                  </h3>
                </div>
                <button
                  onClick={() => setShowCoinModal(false)}
                  className="text-stone-500 hover:text-stone-200 text-lg font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Dual Face Visual Representation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* LADO 1: CARA */}
                <div className={`p-4 rounded-xl border flex flex-col items-center text-center space-y-3 ${isCoinSpiritual(activeCast?.coin || '') ? 'bg-amber-950/30 border-amber-500/60 ring-1 ring-amber-500/30' : 'bg-black border-zinc-900'}`}>
                  <div className="w-28 h-28 relative">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <circle cx="50" cy="50" r="46" fill="url(#coinGoldRim)" stroke="#451a03" strokeWidth="2" />
                      <circle cx="50" cy="50" r="41" fill="none" stroke="#fef08a" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.8" />
                      <circle cx="50" cy="50" r="37" fill="url(#coinFaceInner)" stroke="#ca8a04" strokeWidth="1.5" />
                      
                      {/* Text CARA / ESPIRITUAL */}
                      <text x="50" y="24" textAnchor="middle" fill="#fef08a" fontSize="6.5" fontWeight="bold" fontFamily="serif" letterSpacing="0.8">CARA</text>
                      <text x="50" y="78" textAnchor="middle" fill="#eab308" fontSize="5.5" fontWeight="bold" fontFamily="serif" letterSpacing="0.6">ESPIRITUAL</text>

                      {/* Straight Trident of Exu - Scaled down to prevent burst/clipping */}
                      <line x1="50" y1="65" x2="50" y2="44" stroke="#fef08a" strokeWidth="2.2" strokeLinecap="round" />
                      <line x1="40" y1="50" x2="60" y2="50" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" />
                      <line x1="40" y1="50" x2="40" y2="42" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" />
                      <line x1="60" y1="50" x2="60" y2="42" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" />

                      {/* Arrow Tips */}
                      <path d="M38,43 L40,37 L42,43 Z" fill="#fef08a" />
                      <path d="M48,40 L50,33 L52,40 Z" fill="#fef08a" />
                      <path d="M58,43 L60,37 L62,43 Z" fill="#fef08a" />
                    </svg>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-amber-400 text-base">LADO A: CARA</h4>
                    <span className="text-xs font-semibold text-stone-200 block">Plano Espiritual (Ku-Mpemba)</span>
                    <span className="text-[11px] text-amber-300/80 font-mono block">Instância Espiritual</span>
                    <p className="text-[11px] text-stone-400 leading-relaxed pt-1">
                      Indica que a questão atua no plano sutil, mental e nas demandas espirituais.
                    </p>
                  </div>
                </div>

                {/* LADO 2: COROA */}
                <div className={`p-4 rounded-xl border flex flex-col items-center text-center space-y-3 ${!isCoinSpiritual(activeCast?.coin || '') ? 'bg-rose-950/30 border-rose-500/60 ring-1 ring-rose-500/30' : 'bg-black border-zinc-900'}`}>
                  <div className="w-28 h-28 relative">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <circle cx="50" cy="50" r="46" fill="url(#coinGoldRim)" stroke="#451a03" strokeWidth="2" />
                      <circle cx="50" cy="50" r="41" fill="none" stroke="#fef08a" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.8" />
                      <circle cx="50" cy="50" r="37" fill="url(#coinFaceInner)" stroke="#ca8a04" strokeWidth="1.5" />

                      {/* Text COROA / MATERIAL */}
                      <text x="50" y="24" textAnchor="middle" fill="#fda4af" fontSize="6.5" fontWeight="bold" fontFamily="serif" letterSpacing="0.8">COROA</text>
                      <text x="50" y="78" textAnchor="middle" fill="#f43f5e" fontSize="5.5" fontWeight="bold" fontFamily="serif" letterSpacing="0.6">MATERIAL</text>
                      
                      {/* Curved Trident of Pombagira - Scaled down to prevent burst/clipping */}
                      <line x1="50" y1="65" x2="50" y2="44" stroke="#f43f5e" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M40,50 C40,58 60,58 60,50" stroke="#f43f5e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                      <line x1="40" y1="50" x2="40" y2="42" stroke="#f43f5e" strokeWidth="1.8" strokeLinecap="round" />
                      <line x1="60" y1="50" x2="60" y2="42" stroke="#f43f5e" strokeWidth="1.8" strokeLinecap="round" />

                      {/* Arrow Tips */}
                      <path d="M38,43 L40,37 L42,43 Z" fill="#f43f5e" />
                      <path d="M48,40 L50,33 L52,40 Z" fill="#f43f5e" />
                      <path d="M58,43 L60,37 L62,43 Z" fill="#f43f5e" />
                    </svg>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-rose-400 text-base">LADO B: COROA</h4>
                    <span className="text-xs font-semibold text-stone-200 block">Plano Material (Ku-Nseke)</span>
                    <span className="text-[11px] text-purple-300/80 font-mono block">Instância Material</span>
                    <p className="text-[11px] text-stone-400 leading-relaxed pt-1">
                      Indica que a questão atua no plano físico, financeiro, saúde e caminhos materiais.
                    </p>
                  </div>
                </div>
              </div>

              {activeCast && (
                <div className="p-3 bg-black rounded-xl border border-zinc-900 text-center text-xs text-stone-300">
                  <span>Resultado nesta Caída: </span>
                  <strong className={isCoinSpiritual(activeCast.coin) ? 'text-amber-400' : 'text-rose-400'}>
                    {isCoinSpiritual(activeCast.coin) ? 'CARA (Campo Espiritual / Ku-Mpemba)' : 'COROA (Campo Material / Ku-Nseke)'}
                  </strong>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setShowCoinModal(false)}
                  className="bg-red-950 hover:bg-red-900 text-stone-100 px-5 py-2 rounded-xl font-semibold text-xs border border-red-900/60 transition-colors cursor-pointer"
                >
                  Fechar Inspeção da Moeda
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Item Inspection Modal */}
      <AnimatePresence>
        {selectedItemInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedItemInfo(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-black border border-amber-900/40 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between border-b border-zinc-900 pb-3">
                <div>
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block">{selectedItemInfo.type}</span>
                  <h3 className="text-xl font-serif text-stone-100 font-semibold">{selectedItemInfo.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedItemInfo(null)}
                  className="text-stone-500 hover:text-stone-200 text-lg font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs text-stone-300 leading-relaxed">
                <div>
                  <span className="text-stone-500 font-medium">Fundamento e Significado:</span>
                  <p className="text-amber-400 font-serif text-sm mt-0.5">{selectedItemInfo.symbolism}</p>
                </div>

                <div className="p-3 bg-black rounded-xl border border-zinc-900">
                  <p>{selectedItemInfo.description}</p>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setSelectedItemInfo(null)}
                  className="bg-red-950 hover:bg-red-900 text-stone-100 px-5 py-2 rounded-xl font-semibold text-xs border border-red-900/60 transition-colors cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Consecrated Tools Real Photo Modal */}
      <AnimatePresence>
        {showToolsPhotoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setShowToolsPhotoModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-zinc-950 border border-amber-500/50 rounded-3xl p-6 max-w-2xl w-full shadow-2xl space-y-5 my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between border-b border-zinc-900 pb-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-bold">
                    Registro Fotográfico Real do Acervo Sacerdotal
                  </span>
                  <h3 className="text-xl md:text-2xl font-serif text-stone-100 font-bold">
                    Instrumentos Sagrados Consagrados da Quimbanda
                  </h3>
                </div>
                <button
                  onClick={() => setShowToolsPhotoModal(false)}
                  className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-zinc-800 text-stone-400 hover:text-stone-100 flex items-center justify-center text-sm font-bold cursor-pointer transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Photo Display */}
              <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl bg-black">
                <img
                  src="/quimbanda_buzios_trident.jpg"
                  alt="Instrumentos Sagrados da Quimbanda: Tridente de Ferro Forjado e Búzios"
                  className="w-full h-auto object-cover max-h-[380px]"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 text-xs text-stone-200">
                  <strong className="text-amber-400 block font-mono text-[11px] uppercase">
                    Ponteiro de Ferro Forjado de Exu & Búzios Africanos Consagrados
                  </strong>
                  Ferro batido a fogo no assentamento da tronqueira, repousando sobre couro consagrado e pemba de raiz.
                </div>
              </div>

              {/* Doctrinal Explanation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-stone-300">
                <div className="p-3.5 bg-black/60 rounded-xl border border-zinc-900 space-y-1">
                  <strong className="text-amber-400 font-mono uppercase text-[11px] block">
                    1. Tridente de Ferro Batido (Ponteiro)
                  </strong>
                  <p className="text-stone-300 leading-relaxed font-serif">
                    O ferro forjado artesanalmente não é desenho abstrato: é metal bruto condutor de força (nkisi/axé), assentado para fixar a direção dos 7 Reinos e polarizar a corrente de Exu e Pombagira.
                  </p>
                </div>

                <div className="p-3.5 bg-black/60 rounded-xl border border-zinc-900 space-y-1">
                  <strong className="text-red-400 font-mono uppercase text-[11px] block">
                    2. Búzios Africanos Naturais & Búzio Negro
                  </strong>
                  <p className="text-stone-300 leading-relaxed font-serif">
                    Conchas marinhas naturais calcificadas. A fenda (lábios) aberta ou fechada canaliza a fala dos mortos e dos guardiões. O 8º Búzio Negro (Maioral) sela a resposta final em concordância (+) ou alerta (−).
                  </p>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setShowToolsPhotoModal(false)}
                  className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-lg"
                >
                  Voltar ao Tabuleiro
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
