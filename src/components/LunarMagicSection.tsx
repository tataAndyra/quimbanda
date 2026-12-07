import React, { useState, useEffect } from "react";
import {
  Moon,
  Clock,
  Calendar,
  Compass,
  BookOpen,
  Copy,
  ChevronRight,
  ShieldCheck,
  RefreshCw,
  AlertTriangle,
  Leaf,
  Lock,
  Sun,
} from "lucide-react";
import { FlamingSevenStar } from './FlamingSevenStar';
import {
  calculateLunarState,
  calculatePlanetaryHours,
  lunarPhasesCatalog,
  sevenPlanetaryDays,
  ancestralNumerology,
  quimbandaMasterNumbers,
  matriarchyTreatise,
  EIGHT_MOON_STAGES,
  PlanetaryHourSlot,
} from "../data/lunar_astro";

interface LunarMagicSectionProps {
  isSubscribed: boolean;
  isAdmin: boolean;
  canAccessFullLunar?: boolean;
  onOpenSubscriptionModal: () => void;
  onSelectKingdom: (kingdomId: string) => void;
  onAdminCopy?: (text: string, label?: string) => void;
}

/**
 * Renderiza o Orbe Lunar Interativo em SVG de alta precisão astronômica
 * calculando a curvatura exata do terminador (sombra/luz) segundo cycleFraction (0..1).
 */
const InteractiveMoonOrb: React.FC<{
  cycleFraction: number;
  illuminationPercent: number;
  size?: number;
  isInteractivePreview?: boolean;
}> = ({ cycleFraction, illuminationPercent, size = 180, isInteractivePreview = false }) => {
  const r = 44;
  const cx = 50;
  const cy = 50;

  // Normaliza cycleFraction em [0, 1)
  const f = ((cycleFraction % 1) + 1) % 1;
  const isNew = illuminationPercent < 1.5;
  const isFull = illuminationPercent > 98.5;
  const isWaxing = f < 0.5;

  // Cálculo geométrico do terminador elíptico para fase lunar realista
  // f=0 (Nova), f=0.25 (Quarto Crescente), f=0.5 (Cheia), f=0.75 (Quarto Minguante)
  const phaseCos = Math.cos(f * 2 * Math.PI);
  const rx = Math.max(0.01, Math.abs(phaseCos) * r);

  let litPath = "";
  if (isFull) {
    litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
  } else if (!isNew) {
    if (isWaxing) {
      // Lado direito iluminado (Hemisfério/Visão Padrão Ritual)
      // Arco externo direito de (cx, cy-r) até (cx, cy+r)
      // Terminador volta de (cx, cy+r) até (cx, cy-r)
      const sweepTerminator = f < 0.25 ? 0 : 1;
      litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${sweepTerminator} ${cx} ${cy - r} Z`;
    } else {
      // Lado esquerdo iluminado (Minguante)
      const sweepTerminator = f < 0.75 ? 1 : 0;
      litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${sweepTerminator} ${cx} ${cy - r} Z`;
    }
  }

  return (
    <div
      className="relative flex items-center justify-center select-none shrink-0"
      style={{ width: size, height: size }}
    >
      {/* Halo Astral Pulsante */}
      <div
        className={`absolute inset-0 rounded-full blur-2xl transition-all duration-700 pointer-events-none ${
          illuminationPercent > 75
            ? "bg-amber-300/30 scale-110"
            : illuminationPercent > 25
            ? "bg-amber-400/20 scale-100"
            : "bg-purple-900/30 scale-95"
        }`}
      />

      <svg
        viewBox="0 0 100 100"
        className="w-full h-full relative z-10 overflow-visible drop-shadow-[0_0_25px_rgba(251,191,36,0.28)]"
      >
        <defs>
          <radialGradient id="moonLitGrad" cx="38%" cy="35%" r="68%">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="85%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </radialGradient>
          <radialGradient id="moonDarkGrad" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#18181b" />
            <stop offset="75%" stopColor="#09090b" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
          <clipPath id="moonDiskClip">
            <circle cx={cx} cy={cy} r={r} />
          </clipPath>
        </defs>

        {/* Anel Zodiacal / Roda Ritual Externa */}
        <circle
          cx={cx}
          cy={cy}
          r={48}
          fill="none"
          stroke="rgba(245, 158, 11, 0.28)"
          strokeWidth="0.6"
          strokeDasharray="2 2"
        />

        {/* Disco Escuro Base (Lado na Sombra de Îasy-Pytuna) */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="url(#moonDarkGrad)"
          stroke="rgba(245, 158, 11, 0.35)"
          strokeWidth="0.8"
        />

        {/* Parte Iluminada Realista */}
        {!isNew && (
          <g clipPath="url(#moonDiskClip)">
            <path d={litPath} fill="url(#moonLitGrad)" className="transition-all duration-500" />
          </g>
        )}

        {/* Textura Sutil de Crateras / Mares Lunares */}
        <g clipPath="url(#moonDiskClip)" opacity={isNew ? 0.18 : 0.26}>
          <circle cx="38" cy="34" r="7.5" fill="#78350f" />
          <circle cx="58" cy="30" r="9.5" fill="#78350f" />
          <circle cx="64" cy="48" r="8" fill="#78350f" />
          <circle cx="44" cy="56" r="10.5" fill="#78350f" />
          <circle cx="33" cy="64" r="5.5" fill="#78350f" />
          <circle cx="57" cy="68" r="6" fill="#78350f" />
          <circle cx="48" cy="24" r="4" fill="#92400e" />
        </g>

        {/* Borda Interna de Brilho Prateado/Dourado */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={isInteractivePreview ? "rgba(192, 132, 252, 0.65)" : "rgba(251, 191, 36, 0.55)"}
          strokeWidth="1.1"
        />
      </svg>
    </div>
  );
};

export const LunarMagicSection: React.FC<LunarMagicSectionProps> = ({
  isAdmin,
  canAccessFullLunar = true,
  onOpenSubscriptionModal,
  onSelectKingdom,
  onAdminCopy,
}) => {
  // Relógio automático em tempo real (atualiza a cada 1 segundo!)
  const [liveNow, setLiveNow] = useState<Date>(() => new Date());
  // Modo interativo: permite simular qualquer data ou clicar nas 8 fases sem perder o relógio automático
  const [customDateStr, setCustomDateStr] = useState<string>("");
  const [simulatedFractionOffset, setSimulatedFractionOffset] = useState<number | null>(null);

  const [subTab, setSubTab] = useState<"realtime" | "phases" | "numerology" | "matriarchy">("realtime");
  const [hourFilter, setHourFilter] = useState<"all" | "ouro" | "amor" | "guerra" | "kalunga" | "comercio">("all");
  const [selectedHourSlot, setSelectedHourSlot] = useState<PlanetaryHourSlot | null>(null);

  // Calculadora Numerológica Interativa na Aba 3
  const [customNumDate, setCustomNumDate] = useState<string>("");
  const [selectedNumberCard, setSelectedNumberCard] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Data efetiva usada nos cálculos (Tempo Real Automático vs Simulador Interativo)
  const isSimulating = Boolean(customDateStr) || simulatedFractionOffset !== null;

  const effectiveDate = React.useMemo(() => {
    if (customDateStr) {
      const parsed = new Date(`${customDateStr}T21:00:00`);
      if (!isNaN(parsed.getTime())) return parsed;
    }
    if (simulatedFractionOffset !== null) {
      const currentCalc = calculateLunarState(liveNow);
      let deltaFrac = simulatedFractionOffset - currentCalc.cycleFraction;
      const SYNODIC_MS = 29.530588853 * 86400000;
      return new Date(liveNow.getTime() + deltaFrac * SYNODIC_MS);
    }
    return liveNow;
  }, [liveNow, customDateStr, simulatedFractionOffset]);

  const lunarState = calculateLunarState(effectiveDate);
  const planetaryState = calculatePlanetaryHours(effectiveDate);

  const [selectedPhaseId, setSelectedPhaseId] = useState<"nova" | "crescente" | "cheia" | "minguante">(
    () => calculateLunarState(new Date()).phaseKey
  );
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(() => new Date().getDay());

  // Sincroniza fase selecionada quando o usuário clica na roda das 8 fases
  const handleSelectEightStage = (stageFraction: number, stageKey: "nova" | "crescente" | "cheia" | "minguante") => {
    setCustomDateStr("");
    setSimulatedFractionOffset(stageFraction);
    setSelectedPhaseId(stageKey);
  };

  const handleResetToAutoLive = () => {
    setCustomDateStr("");
    setSimulatedFractionOffset(null);
    const current = calculateLunarState(new Date());
    setSelectedPhaseId(current.phaseKey);
    setSelectedDayIndex(new Date().getDay());
  };

  const activePhase =
    lunarPhasesCatalog.find((p) => p.id === selectedPhaseId) ||
    lunarState.primaryPhaseInfo;

  const activeDayInfo =
    sevenPlanetaryDays.find((d) => d.dayIndex === selectedDayIndex) ||
    sevenPlanetaryDays[0];

  const inspectedSlot = selectedHourSlot || planetaryState.currentSlot;

  const filterSlotMatch = (slot: PlanetaryHourSlot) => {
    if (hourFilter === "all") return true;
    return slot.meaning.categoryTag === hourFilter;
  };

  // Cálculo da calculadora numerológica interativa
  const customNumerologyResult = React.useMemo(() => {
    if (!customNumDate) return null;
    const parts = customNumDate.split("-");
    if (parts.length !== 3) return null;
    const [y, m, d] = parts;
    const digits = `${d}${m}${y}`.split("").map(Number);
    const rawSum = digits.reduce((a, b) => a + b, 0);
    let sum = rawSum;
    while (sum > 9) {
      sum = String(sum)
        .split("")
        .map(Number)
        .reduce((a, b) => a + b, 0);
    }
    const vib = ancestralNumerology.find((n) => n.number === sum) || ancestralNumerology[0];
    return {
      formula: `${d}/${m}/${y} → Soma ${rawSum} → Vibração ${sum}`,
      vibration: vib,
    };
  }, [customNumDate]);

  return (
    <div id="tab-lunar-magic" className="space-y-8 animate-fadeIn">
      {/* =====================================================================
          OBSERVATÓRIO LUNAR & ASTRAL INTERATIVO EM TEMPO REAL (SEMPRE VISÍVEL)
         ===================================================================== */}
      <div className="relative bg-gradient-to-b from-zinc-950 via-black to-zinc-950 border border-amber-500/40 rounded-3xl p-6 md:p-10 shadow-2xl overflow-hidden space-y-8">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-700/10 rounded-full blur-3xl pointer-events-none" />

        {/* Cabeçalho + Sub-Abas Organizadas */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-zinc-800/90 pb-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full font-bold">
                <Moon className="w-3.5 h-3.5" />
                Astronomia Ancestral · Horas Planetárias · Matriarcado
              </span>

              {!isSimulating ? (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 px-3 py-1 rounded-full font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Automático em Tempo Real • {liveNow.toLocaleTimeString("pt-BR")}
                </span>
              ) : (
                <button
                  onClick={handleResetToAutoLive}
                  className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-purple-200 bg-purple-950/90 hover:bg-purple-900 border border-purple-400/60 px-3 py-1 rounded-full font-bold cursor-pointer transition-all shadow-md"
                >
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  Modo Simulador Ativo — Clique p/ Voltar ao Tempo Real
                </button>
              )}
            </div>

            <h2 className="text-3xl md:text-4xl font-serif text-stone-100 font-bold tracking-wide">
              Lua (Îasy), Os 7 Astros, Horas Planetárias & O Sagrado Feminino
            </h2>
            <p className="text-sm md:text-base text-stone-300 font-serif leading-relaxed">
              Observatório astronômico e litúrgico interativo em tempo real: acompanhe a Lua viva no céu agora, explore as 8 Fases Lunares, as 24 Horas Planetárias Caldeias, a Numerologia Ancestral e o Tratado do Matriarcado.
            </p>
          </div>

          {/* 4 Abas Organizadas */}
          <div className="flex flex-wrap lg:flex-col gap-2 shrink-0">
            <button
              onClick={() => setSubTab("realtime")}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer flex items-center gap-2 border transition-all ${
                subTab === "realtime"
                  ? "bg-amber-500 text-black border-amber-400 font-bold shadow-lg shadow-amber-500/20"
                  : "bg-zinc-900 text-stone-200 border-zinc-800 hover:border-amber-500/40"
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>1. Relógio Astral & Horas Planetárias</span>
            </button>
            <button
              onClick={() => setSubTab("phases")}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer flex items-center gap-2 border transition-all ${
                subTab === "phases"
                  ? "bg-amber-500 text-black border-amber-400 font-bold shadow-lg shadow-amber-500/20"
                  : "bg-zinc-900 text-stone-200 border-zinc-800 hover:border-amber-500/40"
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>2. As 4 Luas & Os 7 Dias dos Astros</span>
            </button>
            <button
              onClick={() => setSubTab("numerology")}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer flex items-center gap-2 border transition-all ${
                subTab === "numerology"
                  ? "bg-amber-500 text-black border-amber-400 font-bold shadow-lg shadow-amber-500/20"
                  : "bg-zinc-900 text-stone-200 border-zinc-800 hover:border-amber-500/40"
              }`}
            >
              <FlamingSevenStar size={16} showBorder={false} />
              <span>3. Numerologia Sagrada & Contagens</span>
            </button>
            <button
              onClick={() => setSubTab("matriarchy")}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer flex items-center gap-2 border transition-all ${
                subTab === "matriarchy"
                  ? "bg-amber-500 text-black border-amber-400 font-bold shadow-lg shadow-amber-500/20"
                  : "bg-zinc-900 text-stone-200 border-zinc-800 hover:border-amber-500/40"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>4. Tratado do Matriarcado & Pombagira</span>
            </button>
          </div>
        </div>

        {/* Painel Central da Lua Viva Interativa + Status Triplo */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-zinc-950/90 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-inner">
          {/* Coluna Esquerda: Orbe Lunar Interativo em Tempo Real */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6 border-b lg:border-b-0 lg:border-r border-zinc-800/80 pb-6 lg:pb-0 lg:pr-6">
            <InteractiveMoonOrb
              cycleFraction={lunarState.cycleFraction}
              illuminationPercent={lunarState.illuminationPercent}
              size={175}
              isInteractivePreview={isSimulating}
            />

            <div className="space-y-2.5 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[11px] font-mono font-bold uppercase">
                <span>{lunarState.illuminationPercent}% Iluminada</span>
                <span>•</span>
                <span>{lunarState.isWaxing ? "Crescente ↑" : "Minguante ↓"}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-serif font-bold text-amber-200 leading-snug">
                {lunarState.precisePhaseName}
              </h3>

              <p className="text-xs font-mono text-amber-400/90">
                {lunarState.preciseTupiName}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-mono text-stone-300">
                <div className="bg-black/70 border border-zinc-800 rounded-xl px-3 py-1.5">
                  <span className="text-stone-500 block text-[10px]">IDADE LUNAR</span>
                  <strong>{lunarState.synodicAgeDays} dias</strong> / 29.5d
                </div>
                <div className="bg-black/70 border border-zinc-800 rounded-xl px-3 py-1.5">
                  <span className="text-stone-500 block text-[10px]">ÂNGULO ASTRAL</span>
                  <strong>{lunarState.phaseAngleDeg}°</strong> ({lunarState.phaseKey.toUpperCase()})
                </div>
              </div>

              <p className="text-[11px] text-stone-400 font-serif italic pt-1">
                {lunarState.tideType}
              </p>
            </div>
          </div>

          {/* Coluna Direita: Próximas Luas, Hora Planetária ao Vivo e Numerologia */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card Hora Planetária Vigente com Barra de Progresso */}
              <div className="bg-black/80 border border-amber-500/30 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase text-amber-400 font-bold">
                    Hora Planetária Vigente ({planetaryState.currentSlot.startHourFormatted} - {planetaryState.currentSlot.endHourFormatted})
                  </span>
                  <span className="text-[10px] font-mono bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/40">
                    {planetaryState.currentSlot.period} #{planetaryState.currentSlot.hourNumber}
                  </span>
                </div>
                <div className="text-base sm:text-lg font-serif font-bold text-amber-300">
                  {planetaryState.currentSlot.meaning.symbol} {planetaryState.currentSlot.meaning.title}
                </div>
                <p className="text-xs text-stone-200 font-serif leading-relaxed">
                  {planetaryState.currentSlot.meaning.vibration}
                </p>
                <p className="text-[11px] text-emerald-300 font-serif leading-relaxed bg-emerald-950/30 border border-emerald-800/40 rounded-lg px-2.5 py-1.5">
                  <strong className="font-mono uppercase text-[10px] text-emerald-400">✓ Favorável agora:</strong>{" "}
                  {planetaryState.currentSlot.meaning.bestFor}
                </p>
                {/* Barra de Progresso Automática da Hora Planetária */}
                <div className="space-y-1 pt-1">
                  <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-500"
                      style={{ width: `${planetaryState.currentSlot.progressPercentIfCurrent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-stone-400">
                    <span>Restam {planetaryState.currentSlot.minutesRemainingIfCurrent} min</span>
                    <span>Próxima: {planetaryState.nextSlot.meaning.symbol} {planetaryState.nextSlot.planet}</span>
                  </div>
                </div>
              </div>

              {/* Card Vibração Numerológica + Contagem para Lua Cheia/Nova */}
              <div className="bg-black/80 border border-amber-500/30 rounded-2xl p-4 space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block">
                    Vibração Numerológica ({effectiveDate.toLocaleDateString("pt-BR")})
                  </span>
                  <div className="text-lg font-serif font-bold text-stone-100 mt-0.5">
                    Número {lunarState.dayNumerology.number} — {lunarState.dayNumerology.name}
                  </div>
                  <div className="text-[11px] font-mono text-stone-400 mt-0.5">
                    {lunarState.dayCalculationFormula}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-900 text-[10px] font-mono">
                  <div className="text-amber-200">
                    Próx. Lua Cheia: <strong>{lunarState.daysUntilNextFull} dias</strong>
                  </div>
                  <div className="text-purple-300">
                    Próx. Lua Nova: <strong>{lunarState.daysUntilNextNew} dias</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Calendário Automático das Próximas 4 Fases Lunares + Simulador de Data */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-black/60 border border-zinc-800/90 rounded-2xl p-3.5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1">
                {lunarState.nextPhases.map((np, i) => (
                  <div key={i} className="bg-zinc-950/90 border border-zinc-800/80 rounded-xl px-2.5 py-1.5 text-center">
                    <span className="text-[9px] font-mono uppercase text-amber-400 block leading-tight">
                      {np.phase}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-stone-200">
                      {np.date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1.5 bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <input
                    type="date"
                    value={customDateStr}
                    onChange={(e) => {
                      setSimulatedFractionOffset(null);
                      setCustomDateStr(e.target.value);
                      if (e.target.value) {
                        const d = new Date(`${e.target.value}T21:00:00`);
                        if (!isNaN(d.getTime())) {
                          setSelectedPhaseId(calculateLunarState(d).phaseKey);
                          setSelectedDayIndex(d.getDay());
                        }
                      }
                    }}
                    className="bg-transparent text-[11px] font-mono text-stone-200 focus:outline-none cursor-pointer"
                    title="Simular a Lua e os Astros em qualquer data"
                  />
                </div>
                {isSimulating && (
                  <button
                    onClick={handleResetToAutoLive}
                    className="px-2.5 py-1.5 bg-amber-500 text-black font-bold rounded-xl text-[10px] font-mono uppercase cursor-pointer hover:brightness-110"
                    title="Voltar ao Relógio Automático Agora"
                  >
                    Hoje
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Roda Interativa das 8 Etapas do Ciclo Lunar (EIGHT_MOON_STAGES) */}
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 font-bold">
              Roda Interativa das 8 Passagens de Îasy (Clique em qualquer fase para simular e estudar):
            </span>
            <span className="text-[11px] font-serif italic text-stone-400">
              A fase ativa no céu está destacada com borda dourada
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {EIGHT_MOON_STAGES.map((stage) => {
              const isCurrentStage = lunarState.eightPhaseIndex === stage.index;
              const stageIllum = Math.round(((1 - Math.cos(stage.fraction * 2 * Math.PI)) / 2) * 100);
              return (
                <button
                  key={stage.index}
                  onClick={() => {
                    handleSelectEightStage(stage.fraction, stage.key);
                    setSubTab("phases");
                  }}
                  className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-2 cursor-pointer transition-all ${
                    isCurrentStage
                      ? "bg-amber-950/60 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.25)] scale-[1.02]"
                      : "bg-zinc-950/80 border-zinc-800/80 hover:border-amber-500/40 hover:bg-zinc-900/70"
                  }`}
                >
                  <InteractiveMoonOrb
                    cycleFraction={stage.fraction}
                    illuminationPercent={stageIllum}
                    size={44}
                  />
                  <div className="space-y-0.5">
                    <span className="text-[11px] font-serif font-bold text-stone-100 block leading-tight">
                      {stage.name}
                    </span>
                    <span className="text-[9px] font-mono text-amber-400/90 block">
                      {stage.tupi}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Se o visitante não tiver plano Mensal+ e não for Admin, mostra o aviso para desbloquear as tabelas profundas, mantendo o Observatório Lunar Interativo acima 100% funcional */}
      {!canAccessFullLunar && !isAdmin ? (
        <div className="bg-zinc-950 border border-amber-500/40 rounded-3xl p-8 md:p-12 text-center space-y-5 flex flex-col items-center justify-center shadow-2xl">
          <div className="w-14 h-14 rounded-full bg-amber-500/15 border border-amber-500/40 flex items-center justify-center">
            <Lock className="w-7 h-7 text-amber-400" />
          </div>
          <div className="space-y-2 max-w-2xl">
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
              ACERVO LITÚRGICO COMPLETO • PLANO MENSAL, TRIMESTRAL OU ANUAL 777
            </span>
            <h3 className="text-2xl font-serif text-amber-300 font-bold">
              Desbloqueie a Tabela Completa das 24 Horas Planetárias, Regências de Exu/Pombagira nas 4 Luas, Numerologia & Tratado do Matriarcado
            </h3>
            <p className="text-sm text-stone-300 font-serif leading-relaxed">
              O Observatório Lunar em Tempo Real acima é livre para consulta. Para acessar os segredos de feitiçaria de cada fase lunar, colheita de folhas (Ka'a), tabela das 24 Horas Caldeias e os 3 Capítulos do Matriarcado Sagrado, ative seu plano.
            </p>
          </div>
          <button
            onClick={onOpenSubscriptionModal}
            className="px-6 py-3.5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:brightness-110 text-black font-black rounded-xl text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2 cursor-pointer"
          >
            <Lock className="w-4 h-4" /> Desbloquear Acervo Completo de Lua & Astros
          </button>
        </div>
      ) : (
        <>
          {/* =====================================================================
              ABA 1: RELÓGIO ASTRAL & AS 24 HORAS PLANETÁRIAS CALDEIAS
             ===================================================================== */}
          {subTab === "realtime" && (
            <div className="space-y-8">
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6">
                <div className="border-b border-zinc-800 pb-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono uppercase text-amber-400">
                      Ordem Caldeia Tradicional • 24 Horas Mágicas
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-stone-100">
                      Tabela Interativa das 24 Horas Planetárias (Diurnas & Noturnas)
                    </h3>
                  </div>
                  <div className="text-xs font-mono text-stone-300 bg-black/70 border border-zinc-800 px-4 py-2 rounded-xl">
                    Regente do Dia: <strong className="text-amber-300">{planetaryState.dayRuler}</strong> · Regente da Noite:{" "}
                    <strong className="text-purple-300">{planetaryState.nightRuler}</strong>
                  </div>
                </div>

                {/* Filtro Interativo de Intenção Mágica */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono uppercase text-stone-400 mr-1">
                    Filtrar Horas por Finalidade:
                  </span>
                  {[
                    { id: "all", label: "Todas as 24 Horas" },
                    { id: "ouro", label: "Ouro, Prosperidade & Coroa" },
                    { id: "amor", label: "Amor, Sedução & Vidência" },
                    { id: "guerra", label: "⚔️ Guerra, Defesa & Corte" },
                    { id: "kalunga", label: "Kalunga, Almas & Trancamento" },
                    { id: "comercio", label: "Comércio, Jogo & Estrada" },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setHourFilter(f.id as any)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border transition-all ${
                        hourFilter === f.id
                          ? "bg-amber-500 text-black border-amber-400 font-bold"
                          : "bg-black text-stone-300 border-zinc-800 hover:border-amber-500/40"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                {/* Painel Detalhado da Hora Planetária Selecionada / Ativa */}
                <div className="bg-amber-950/20 border border-amber-500/40 rounded-2xl p-5 md:p-6 space-y-3 shadow-inner">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono uppercase text-amber-300 font-bold">
                      {inspectedSlot.isCurrent
                        ? `Hora Planetária Ativa neste Momento (${inspectedSlot.period} #${inspectedSlot.hourNumber})`
                        : `Inspecionando Hora ${inspectedSlot.period} #${inspectedSlot.hourNumber}`}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono bg-amber-500 text-black px-3 py-1 rounded-full font-bold">
                        {inspectedSlot.startHourFormatted} às {inspectedSlot.endHourFormatted}
                      </span>
                      {selectedHourSlot && (
                        <button
                          onClick={() => setSelectedHourSlot(null)}
                          className="text-[11px] font-mono text-amber-300 underline cursor-pointer"
                        >
                          Voltar p/ Hora Atual
                        </button>
                      )}
                    </div>
                  </div>
                  <h4 className="text-xl md:text-2xl font-serif font-bold text-stone-100">
                    {inspectedSlot.meaning.symbol} {inspectedSlot.meaning.title} —{" "}
                    <span className="text-amber-300">{inspectedSlot.meaning.vibration}</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs font-serif">
                    <div className="bg-black/70 border border-zinc-800/90 rounded-xl p-3.5 space-y-1">
                      <strong className="text-emerald-400 font-mono uppercase block">
                        ✓ Trabalhos Favoráveis:
                      </strong>
                      <p className="text-stone-200 leading-relaxed">{inspectedSlot.meaning.bestFor}</p>
                    </div>
                    <div className="bg-black/70 border border-zinc-800/90 rounded-xl p-3.5 space-y-1">
                      <strong className="text-amber-400 font-mono uppercase block">
                        Elementos de Sintonia:
                      </strong>
                      <p className="text-stone-200 leading-relaxed">{inspectedSlot.meaning.ritualElements}</p>
                    </div>
                    <div className="bg-black/70 border border-zinc-800/90 rounded-xl p-3.5 space-y-1">
                      <strong className="text-red-400 font-mono uppercase block">
                        ⚠️ Cautela Litúrgica:
                      </strong>
                      <p className="text-stone-200 leading-relaxed">{inspectedSlot.meaning.caution}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* 12 Diurnal Hours */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-2">
                      <Sun className="w-4 h-4 shrink-0" />
                      <span>12 Horas Diurnas (06:00 às 18:00) — Toque na hora para abrir tudo</span>
                    </h4>
                    <div className="space-y-2.5">
                      {planetaryState.diurnalHours.filter(filterSlotMatch).map((slot) => {
                        const isSelected = inspectedSlot.globalIndex === slot.globalIndex;
                        return (
                          <div
                            key={slot.globalIndex}
                            onClick={() => setSelectedHourSlot(slot)}
                            role="button"
                            tabIndex={0}
                            className={`w-full text-left p-3.5 rounded-2xl border flex flex-col gap-1.5 text-xs cursor-pointer transition-all ${
                              slot.isCurrent
                                ? "bg-amber-500/20 border-amber-400 text-stone-100 shadow-md animate-pulse"
                                : isSelected
                                ? "bg-zinc-900 border-amber-500/60 text-stone-100"
                                : "bg-black/60 border-zinc-800/80 text-stone-300 hover:border-zinc-700"
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 w-full">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-amber-200 bg-black/70 px-2 py-0.5 rounded border border-zinc-800 font-bold">
                                  {slot.startHourFormatted} às {slot.endHourFormatted}
                                </span>
                                <span className={`font-bold text-sm ${slot.meaning.colorClass}`}>
                                  {slot.meaning.symbol} {slot.planet}
                                </span>
                                {slot.isCurrent && (
                                  <span className="text-[9px] font-mono uppercase bg-amber-500 text-black px-2 py-0.5 rounded-full font-bold">
                                    AGORA
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] font-mono text-amber-400/90">
                                {isSelected ? "▲ Detalhes abertos" : "▼ Ver detalhes"}
                              </span>
                            </div>

                            <p className="text-xs font-serif text-stone-200 leading-relaxed">
                              {slot.meaning.vibration}
                            </p>

                            {isSelected && (
                              <div className="mt-1.5 pt-2 border-t border-zinc-800/90 space-y-1.5 text-[11px] font-serif">
                                <div className="text-emerald-200">
                                  <strong className="text-emerald-400 font-mono uppercase text-[10px]">
                                    ✓ Trabalhos Favoráveis:{" "}
                                  </strong>
                                  {slot.meaning.bestFor}
                                </div>
                                <div className="text-amber-100">
                                  <strong className="text-amber-400 font-mono uppercase text-[10px]">
                                    Elementos:{" "}
                                  </strong>
                                  {slot.meaning.ritualElements}
                                </div>
                                <div className="text-red-200">
                                  <strong className="text-red-400 font-mono uppercase text-[10px]">
                                    ⚠️ Cautela:{" "}
                                  </strong>
                                  {slot.meaning.caution}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* 12 Nocturnal Hours */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-mono uppercase tracking-wider text-purple-400 font-bold flex items-center gap-2">
                      <Moon className="w-4 h-4 shrink-0" />
                      <span>12 Horas Noturnas (18:00 às 06:00) — Toque na hora para abrir tudo</span>
                    </h4>
                    <div className="space-y-2.5">
                      {planetaryState.nocturnalHours.filter(filterSlotMatch).map((slot) => {
                        const isSelected = inspectedSlot.globalIndex === slot.globalIndex;
                        return (
                          <div
                            key={slot.globalIndex}
                            onClick={() => setSelectedHourSlot(slot)}
                            role="button"
                            tabIndex={0}
                            className={`w-full text-left p-3.5 rounded-2xl border flex flex-col gap-1.5 text-xs cursor-pointer transition-all ${
                              slot.isCurrent
                                ? "bg-amber-500/20 border-amber-400 text-stone-100 shadow-md animate-pulse"
                                : isSelected
                                ? "bg-zinc-900 border-purple-500/60 text-stone-100"
                                : "bg-black/60 border-zinc-800/80 text-stone-300 hover:border-zinc-700"
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 w-full">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-purple-200 bg-black/70 px-2 py-0.5 rounded border border-zinc-800 font-bold">
                                  {slot.startHourFormatted} às {slot.endHourFormatted}
                                </span>
                                <span className={`font-bold text-sm ${slot.meaning.colorClass}`}>
                                  {slot.meaning.symbol} {slot.planet}
                                </span>
                                {slot.isCurrent && (
                                  <span className="text-[9px] font-mono uppercase bg-amber-500 text-black px-2 py-0.5 rounded-full font-bold">
                                    AGORA
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] font-mono text-purple-300/90">
                                {isSelected ? "▲ Detalhes abertos" : "▼ Ver detalhes"}
                              </span>
                            </div>

                            <p className="text-xs font-serif text-stone-200 leading-relaxed">
                              {slot.meaning.vibration}
                            </p>

                            {isSelected && (
                              <div className="mt-1.5 pt-2 border-t border-zinc-800/90 space-y-1.5 text-[11px] font-serif">
                                <div className="text-emerald-200">
                                  <strong className="text-emerald-400 font-mono uppercase text-[10px]">
                                    ✓ Trabalhos Favoráveis:{" "}
                                  </strong>
                                  {slot.meaning.bestFor}
                                </div>
                                <div className="text-amber-100">
                                  <strong className="text-amber-400 font-mono uppercase text-[10px]">
                                    Elementos:{" "}
                                  </strong>
                                  {slot.meaning.ritualElements}
                                </div>
                                <div className="text-red-200">
                                  <strong className="text-red-400 font-mono uppercase text-[10px]">
                                    ⚠️ Cautela:{" "}
                                  </strong>
                                  {slot.meaning.caution}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================================
              ABA 2: AS 4 LUAS NA FEITIÇARIA & OS 7 DIAS DOS ASTROS
             ===================================================================== */}
          {subTab === "phases" && (
            <div className="space-y-8">
              {/* As 4 Fases Lunares Completas */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
                  <div>
                    <span className="text-xs font-mono uppercase text-amber-400">
                      Doutrina de Îasy na Feitiçaria e no Bate-Folha
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-stone-100">
                      As 4 Fases da Lua: Regências de Pombagira, Exu, Ervas e Magia
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {lunarPhasesCatalog.map((ph) => (
                      <button
                        key={ph.id}
                        onClick={() => setSelectedPhaseId(ph.id)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer border transition-all ${
                          activePhase.id === ph.id
                            ? "bg-amber-500 text-black border-amber-400 font-bold shadow-md"
                            : "bg-black text-stone-300 border-zinc-800 hover:border-amber-500/40"
                        }`}
                      >
                        {ph.name.split("(")[0].trim()}
                        {lunarState.phaseKey === ph.id && " (No Céu)"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-black/80 border border-zinc-800 rounded-2xl p-6 space-y-6">
                  <div className="border-b border-zinc-800 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono text-amber-400 block">
                        {activePhase.tupiName} • {activePhase.illuminationRange}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-100 mt-1">
                        {activePhase.name}
                      </h3>
                      <p className="text-xs font-serif italic text-stone-400 mt-1">
                        {activePhase.bantuConcept}
                      </p>
                    </div>
                    <div className="bg-zinc-950 border border-amber-500/30 rounded-xl p-3 text-xs font-serif max-w-sm">
                      <span className="text-[10px] font-mono uppercase text-amber-400 block font-bold">
                        Arquétipo & Rosto Feminino:
                      </span>
                      <strong className="text-stone-100 block">{activePhase.archetype}</strong>
                      <span className="text-stone-400 italic">{activePhase.feminineFace}</span>
                    </div>
                  </div>

                  <p className="text-sm md:text-base text-stone-200 font-serif leading-relaxed">
                    {activePhase.elementalTide}
                  </p>

                  {/* Regências de Pombagira e Exu nesta Lua */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-zinc-950/90 border border-purple-500/30 rounded-xl p-4 space-y-2.5">
                      <strong className="text-purple-300 font-mono text-xs uppercase flex items-center gap-1.5">
                        <FlamingSevenStar size={16} showBorder={false} />
                        Pombagiras Regentes nesta Lua:
                      </strong>
                      <div className="flex flex-wrap gap-1.5">
                        {activePhase.pombagiraRegency.map((pg, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-lg bg-purple-950/60 border border-purple-500/40 text-purple-200 text-xs font-serif"
                          >
                            {pg}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-zinc-950/90 border border-red-500/30 rounded-xl p-4 space-y-2.5">
                      <strong className="text-amber-300 font-mono text-xs uppercase flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-red-400" />
                        Exus Regentes nesta Lua:
                      </strong>
                      <div className="flex flex-wrap gap-1.5">
                        {activePhase.exuRegency.map((ex, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-lg bg-red-950/60 border border-red-500/40 text-amber-200 text-xs font-serif"
                          >
                            {ex}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-serif">
                    <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-3">
                      <strong className="text-amber-400 font-mono uppercase block">
                        ✓ Feitiçarias e Rituais Favoráveis nesta Lua:
                      </strong>
                      <ul className="space-y-1.5 text-stone-200">
                        {activePhase.favorableMagic.map((m, i) => (
                          <li key={i}>• {m}</li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-zinc-900">
                        <strong className="text-red-400 font-mono uppercase flex items-center gap-1.5 mb-1">
                          <AlertTriangle className="w-3.5 h-3.5" /> O Que Evitar nesta Fase:
                        </strong>
                        <ul className="space-y-1 text-red-200/90">
                          {activePhase.avoidMagic.map((av, i) => (
                            <li key={i}>• {av}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-3">
                      <div>
                        <strong className="text-emerald-400 font-mono uppercase flex items-center gap-1.5 mb-1">
                          <Leaf className="w-3.5 h-3.5" /> Regra de Colheita de Ervas (Ka'a):
                        </strong>
                        <p className="text-stone-200 leading-relaxed">{activePhase.herbHarvestRule}</p>
                      </div>
                      <div className="pt-3 border-t border-zinc-900">
                        <strong className="text-purple-400 font-mono uppercase block mb-1">
                          Segredo Ritual Antigo:
                        </strong>
                        <p className="text-stone-200 leading-relaxed">{activePhase.ritualSecret}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Os 7 Dias da Semana & Seus Astros Regentes */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="text-2xl font-serif font-bold text-stone-100">
                    Os 7 Dias da Semana & Seus Astros Regentes na Quimbanda
                  </h3>
                  <span className="text-xs font-mono text-amber-400">
                    Hoje é regido por {sevenPlanetaryDays.find((d) => d.dayIndex === liveNow.getDay())?.planet}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {sevenPlanetaryDays.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setSelectedDayIndex(d.dayIndex)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer border transition-all ${
                        activeDayInfo.dayIndex === d.dayIndex
                          ? "bg-amber-500 text-black border-amber-400 font-bold shadow-md"
                          : "bg-black text-stone-300 border-zinc-800 hover:border-amber-500/40"
                      }`}
                    >
                      {d.planetSymbol} {d.dayName} ({d.planet})
                    </button>
                  ))}
                </div>

                <div className="bg-black/80 border border-zinc-800 rounded-2xl p-6 space-y-5">
                  <div className="border-b border-zinc-800 pb-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono text-amber-400">{activeDayInfo.tupiStarName}</span>
                      <h4 className="text-2xl font-serif font-bold text-stone-100">
                        {activeDayInfo.dayName} — Regência de {activeDayInfo.planet} ({activeDayInfo.planetSymbol})
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold">
                        Nº Sagrado: {activeDayInfo.sacredNumber}
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-700 text-stone-200">
                        {activeDayInfo.element}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-stone-200 font-serif leading-relaxed">
                    {activeDayInfo.ancestralAstronomy}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-serif">
                    <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                      <strong className="text-amber-400 font-mono uppercase block">Essência & Domínio Mágico:</strong>
                      <p className="text-stone-200">{activeDayInfo.energeticEssence}</p>
                      <p className="text-stone-300 italic">{activeDayInfo.magicalDomination}</p>
                    </div>
                    <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                      <strong className="text-emerald-400 font-mono uppercase block">Trabalhos Ideais neste Dia:</strong>
                      <ul className="space-y-1 text-stone-200">
                        {activeDayInfo.idealWorks.map((w, idx) => (
                          <li key={idx}>• {w}</li>
                        ))}
                      </ul>
                      <p className="text-red-300 pt-1">
                        <strong>Evitar:</strong> {activeDayInfo.avoidWorks}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-serif">
                    <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
                      <strong className="text-amber-400 font-mono uppercase block">Metal & Mineral:</strong>
                      <span className="text-stone-200">{activeDayInfo.metal} · {activeDayInfo.stoneMineral}</span>
                    </div>
                    <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
                      <strong className="text-amber-400 font-mono uppercase block">Velas & Defumação:</strong>
                      <span className="text-stone-200">{activeDayInfo.candleColors} · {activeDayInfo.incenseAndResins}</span>
                    </div>
                    <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
                      <strong className="text-amber-400 font-mono uppercase block">Entidades Regentes:</strong>
                      <span className="text-stone-200">{activeDayInfo.rulingEntities}</span>
                    </div>
                  </div>

                  {/* Ervas do Astro & Reinos Alinhados */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                      <strong className="text-emerald-400 font-mono text-xs uppercase block">
                        Folhas e Ervas deste Astro:
                      </strong>
                      <div className="flex flex-wrap gap-1.5">
                        {activeDayInfo.herbsOfTheAstro.map((herb, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-lg bg-emerald-950/50 border border-emerald-500/30 text-emerald-200 text-xs font-serif"
                          >
                            {herb}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                      <strong className="text-amber-400 font-mono text-xs uppercase block">
                        Reinos da Quimbanda Alinhados:
                      </strong>
                      <div className="flex flex-wrap gap-1.5">
                        {activeDayInfo.kingdomsAligned.map((kName, i) => (
                          <button
                            key={i}
                            onClick={() => onSelectKingdom(kName)}
                            className="px-2.5 py-1 rounded-lg bg-amber-950/40 hover:bg-amber-900/50 border border-amber-500/40 text-amber-200 text-xs font-serif flex items-center gap-1 cursor-pointer transition-all"
                          >
                            <Compass className="w-3 h-3 text-amber-400" />
                            <span>{kName}</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================================
              ABA 3: NUMEROLOGIA SAGRADA, CALCULADORA & CONTAGENS MESTRAS
             ===================================================================== */}
          {subTab === "numerology" && (
            <div className="space-y-8">
              {/* Calculadora Numerológica Interativa */}
              <div className="bg-zinc-950 border border-amber-500/40 rounded-2xl p-6 md:p-8 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
                  <div>
                    <span className="text-xs font-mono uppercase text-amber-400">
                      Cálculo de Data de Nascimento ou Data de Trabalho Ritual
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-stone-100">
                      Calculadora Interativa de Vibração Numerológica
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="date"
                      value={customNumDate}
                      onChange={(e) => setCustomNumDate(e.target.value)}
                      className="bg-black border border-amber-500/50 rounded-xl px-3.5 py-2 text-xs font-mono text-amber-200 cursor-pointer"
                    />
                    {customNumDate && (
                      <button
                        onClick={() => setCustomNumDate("")}
                        className="px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs font-mono text-stone-300 cursor-pointer"
                      >
                        Limpar
                      </button>
                    )}
                  </div>
                </div>

                {customNumerologyResult ? (
                  <div className="bg-amber-950/20 border border-amber-500/40 rounded-2xl p-5 space-y-2">
                    <span className="text-xs font-mono text-amber-400 block">
                      Fórmula Calculada: {customNumerologyResult.formula}
                    </span>
                    <h4 className="text-xl font-serif font-bold text-stone-100">
                      Vibração {customNumerologyResult.vibration.number}: {customNumerologyResult.vibration.name}
                    </h4>
                    <p className="text-xs text-amber-200 font-mono">
                      {customNumerologyResult.vibration.tupiConcept} • {customNumerologyResult.vibration.astrologicalLink}
                    </p>
                    <p className="text-sm text-stone-200 font-serif leading-relaxed pt-1">
                      {customNumerologyResult.vibration.quimbandaFoundation}
                    </p>
                    <p className="text-xs text-emerald-300 font-serif pt-1">
                      <strong>Contagem Ritual:</strong> {customNumerologyResult.vibration.ritualCountGuide}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-stone-400 font-serif italic">
                    Selecione qualquer data acima (nascimento de um consulente ou dia de um ritual) para revelar a vibração regente, ou explore os 9 Números Sagrados e os 6 Números Mestres abaixo.
                  </p>
                )}
              </div>

              {/* As 9 Vibrações Numerológicas */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6">
                <h3 className="text-2xl font-serif font-bold text-stone-100">
                  As 9 Vibrações Numerológicas da Quimbanda (Clique para expandir)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {ancestralNumerology.map((num) => {
                    const isTodayNum = lunarState.dayNumerology.number === num.number;
                    const isExpanded = selectedNumberCard === num.number;
                    return (
                      <div
                        key={num.number}
                        onClick={() => setSelectedNumberCard(isExpanded ? null : num.number)}
                        className={`bg-black/80 border rounded-2xl p-5 space-y-2.5 cursor-pointer transition-all ${
                          isTodayNum
                            ? "border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.18)]"
                            : "border-zinc-800 hover:border-amber-500/40"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="w-9 h-9 rounded-xl bg-amber-500 text-black font-mono font-bold text-base flex items-center justify-center">
                            {num.number}
                          </span>
                          <div className="text-right">
                            {isTodayNum && (
                              <span className="text-[9px] font-mono uppercase bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/40 block mb-0.5">
                                Vibração de Hoje
                              </span>
                            )}
                            <span className="text-[11px] font-mono text-amber-400">{num.astrologicalLink}</span>
                          </div>
                        </div>
                        <h4 className="text-base font-serif font-bold text-stone-100">{num.name}</h4>
                        <p className="text-[11px] font-mono text-stone-400">{num.tupiConcept}</p>
                        <p className="text-xs text-stone-300 font-serif leading-relaxed">{num.quimbandaFoundation}</p>
                        <div className="pt-2 border-t border-zinc-900 text-[11px] text-amber-200/90 font-serif space-y-1.5">
                          <div>
                            <strong className="font-mono uppercase text-[10px] text-amber-400 block">
                              Contagem no Chão:
                            </strong>
                            {num.ritualCountGuide}
                          </div>
                          <div>
                            <strong className="font-mono uppercase text-[10px] text-emerald-400 block">
                              Aplicação Prática:
                            </strong>
                            {num.ritualApplication}
                          </div>
                          <div>
                            <strong className="font-mono uppercase text-[10px] text-red-400 block">
                              Alerta de Sombra:
                            </strong>
                            {num.shadowWarning}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Os 6 Números Mestres da Quimbanda (3, 7, 9, 14, 21, 63) */}
              <div className="bg-zinc-950 border border-amber-500/30 rounded-2xl p-6 md:p-8 space-y-6">
                <div>
                  <span className="text-xs font-mono uppercase text-amber-400">
                    Geometria e Contagem Litúrgica Superior
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-stone-100">
                    As Grandes Chaves Numéricas da Quimbanda Ypykuéra (3 · 7 · 9 · 14 · 21 · 63)
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {quimbandaMasterNumbers.map((mn) => (
                    <div
                      key={mn.number}
                      className="bg-black/80 border border-zinc-800 rounded-2xl p-5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-mono font-black text-base">
                          Chave {mn.number}
                        </span>
                        <span className="text-[11px] font-mono text-amber-300">{mn.formula}</span>
                      </div>
                      <h4 className="text-base font-serif font-bold text-stone-100">{mn.title}</h4>
                      <p className="text-xs text-stone-300 font-serif leading-relaxed">{mn.meaning}</p>
                      <div className="pt-2 border-t border-zinc-900 text-[11px] text-emerald-200 font-serif">
                        <strong className="font-mono uppercase text-[10px] text-emerald-400 block">
                          Uso Litúrgico:
                        </strong>
                        {mn.practicalUse}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =====================================================================
              ABA 4: TRATADO DO MATRIARCADO & O PODER DE POMBAGIRA
             ===================================================================== */}
          {subTab === "matriarchy" && (
            <div className="space-y-6">
              {matriarchyTreatise.map((sec) => (
                <article
                  key={sec.id}
                  className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-10 space-y-6 shadow-xl"
                >
                  <div className="border-b border-zinc-800 pb-4 flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono uppercase text-amber-500">
                        Tratado do Matriarcado {sec.numeral}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-100 mt-1">
                        {sec.title}
                      </h3>
                      <p className="text-sm font-serif italic text-stone-400 mt-1">{sec.subtitle}</p>
                    </div>
                    {isAdmin && onAdminCopy && (
                      <button
                        onClick={() =>
                          onAdminCopy(
                            `${sec.title}\n${sec.subtitle}\n\n${sec.paragraphs.join("\n\n")}`,
                            `Seção "${sec.title}" copiada!`
                          )
                        }
                        className="px-3 py-1.5 bg-amber-500/15 border border-amber-500/40 rounded-lg text-xs font-mono text-amber-300 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copiar
                      </button>
                    )}
                  </div>

                  <blockquote className="border-l-2 border-amber-500/70 pl-4 py-1 bg-black/40 rounded-r-xl p-4">
                    <p className="text-base font-serif italic text-amber-200">“{sec.epigraph}”</p>
                    <footer className="text-xs font-mono text-stone-400 mt-1">— {sec.epigraphAuthor}</footer>
                  </blockquote>

                  <div className="space-y-4 text-stone-200 font-serif text-base leading-relaxed">
                    {sec.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-zinc-900">
                    {sec.pillars.map((pil, idx) => (
                      <div key={idx} className="bg-black/70 border border-zinc-800 rounded-xl p-4 space-y-1">
                        <strong className="text-amber-300 font-serif text-sm block">{pil.title}</strong>
                        <span className="text-[11px] font-mono text-stone-400 block">{pil.subtitle}</span>
                        <p className="text-xs text-stone-300 font-serif leading-relaxed pt-1">{pil.description}</p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
