import React, { useState } from "react";
import {
  Compass,
  Search,
  Eye,
  BookOpen,
  Layers,
  ShieldCheck,
  Copy,
  ChevronRight,
  Grid,
  Columns
} from "lucide-react";
import { FlamingSevenStar } from './FlamingSevenStar';
import {
  symbologyTreatiseSections,
  sacredSymbols22,
  geometricStrokePrinciples,
  tridentTypologies,
  pontoRiscadoElements,
  pontoReadingSteps,
  sacredPigments7,
  kingdomSignatureArchetypes7,
  sealSynergyCombos,
  SacredSymbol22
} from "../data/symbology";

interface SymbologySectionProps {
  isSubscribed: boolean;
  isAdmin: boolean;
  onOpenSubscriptionModal: () => void;
  onSelectKingdom: (kingdomId: string) => void;
  onAdminCopy?: (text: string, label?: string) => void;
}

type SymbolFinishMode = "gold" | "pemba" | "urucum" | "jenipapo";

const KINGDOM_BADGE_META: Record<
  string,
  { label: string; textClass: string; borderClass: string }
> = {
  encruzilhada: {
    label: "Reino das Encruzilhadas",
    textClass: "text-red-300",
    borderClass: "border-red-800/60 hover:border-red-500"
  },
  cruzeiro: {
    label: "Reino dos Cruzeiros",
    textClass: "text-purple-300",
    borderClass: "border-purple-800/60 hover:border-purple-500"
  },
  matas: {
    label: "Reino das Matas",
    textClass: "text-emerald-300",
    borderClass: "border-emerald-800/60 hover:border-emerald-500"
  },
  cemiterio: {
    label: "Kalunga Pequena (Cemitério)",
    textClass: "text-slate-300",
    borderClass: "border-slate-700/60 hover:border-slate-400"
  },
  almas: {
    label: "Reino das Almas",
    textClass: "text-stone-200",
    borderClass: "border-stone-700/60 hover:border-stone-400"
  },
  lira: {
    label: "Reino da Lira",
    textClass: "text-amber-300",
    borderClass: "border-amber-700/60 hover:border-amber-400"
  },
  praia: {
    label: "Kalunga Grande (Praia)",
    textClass: "text-cyan-300",
    borderClass: "border-cyan-800/60 hover:border-cyan-400"
  }
};

export const SymbologySection: React.FC<SymbologySectionProps> = ({
  isAdmin,
  onSelectKingdom,
  onAdminCopy
}) => {
  const [subView, setSubView] = useState<"treatise" | "pontos" | "catalog">("treatise");
  const [selectedSymbolId, setSelectedSymbolId] = useState<string>("ybytu");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [pontoCategoryFilter, setPontoCategoryFilter] = useState<string>("all");
  const [selectedKingdomPontoId, setSelectedKingdomPontoId] = useState<string>("encruzilhada");
  const [finishMode, setFinishMode] = useState<SymbolFinishMode>("gold");
  const [catalogLayout, setCatalogLayout] = useState<"inspector" | "grid">("inspector");

  const pontoCategories = [
    "all",
    "Geometria & Campo",
    "Cruzes & Estrelas",
    "Armas & Ferramentas",
    "Astros, Elementos & Sinais"
  ];

  const filteredPontoElements = pontoRiscadoElements.filter(
    (el) => pontoCategoryFilter === "all" || el.category === pontoCategoryFilter
  );

  const activeKingdomSignature =
    kingdomSignatureArchetypes7.find((k) => k.kingdomId === selectedKingdomPontoId) ||
    kingdomSignatureArchetypes7[0];

  const categories = [
    "all",
    "Fogo, Guerra & Comando",
    "Mata, Fauna & Cura",
    "Noite, Morte & Transmutação",
    "Sorte, Riqueza & Sedução",
    "Elementos, Terra & Objetos"
  ];

  const filteredSymbols = sacredSymbols22.filter((sym) => {
    const matchesCategory =
      selectedCategory === "all" || sym.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      q === "" ||
      sym.name.toLowerCase().includes(q) ||
      sym.subtitle.toLowerCase().includes(q) ||
      sym.tupiEtymology.toLowerCase().includes(q) ||
      sym.commonEnergy.toLowerCase().includes(q) ||
      sym.element.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const activeSymbol: SacredSymbol22 =
    filteredSymbols.find((s) => s.id === selectedSymbolId) ||
    filteredSymbols[0] ||
    sacredSymbols22[0];

  const activeSymbolCombos = sealSynergyCombos.filter(
    (c) => c.seal1Id === activeSymbol.id || c.seal2Id === activeSymbol.id
  );

  const renderEnhancedSymbolFrame = (
    sym: SacredSymbol22,
    size: "sm" | "md" | "lg" = "lg"
  ) => {
    const dimensions =
      size === "sm"
        ? "w-12 h-12 p-1.5"
        : size === "md"
        ? "w-28 h-28 p-3.5"
        : "w-48 h-48 md:w-56 md:h-56 p-6";

    const containerStyles =
      finishMode === "gold"
        ? "bg-[#0b0908] border-amber-500/40 shadow-[inset_0_0_28px_rgba(245,158,11,0.12),0_0_25px_rgba(0,0,0,0.9)]"
        : finishMode === "pemba"
        ? "bg-zinc-950 border-stone-400/40 shadow-[inset_0_0_24px_rgba(255,255,255,0.06),0_0_20px_rgba(0,0,0,0.85)]"
        : finishMode === "urucum"
        ? "bg-[#140707] border-red-600/50 shadow-[inset_0_0_28px_rgba(220,38,38,0.18),0_0_25px_rgba(0,0,0,0.9)]"
        : "bg-[#f4ebd9] border-red-900/50 shadow-[inset_0_0_24px_rgba(153,27,27,0.12),0_4px_20px_rgba(0,0,0,0.6)]";

    const imgFilterStyle: React.CSSProperties =
      finishMode === "gold"
        ? {
            filter:
              "invert(1) sepia(1) saturate(3.4) hue-rotate(4deg) brightness(1.15) drop-shadow(0 0 6px rgba(245,158,11,0.45))"
          }
        : finishMode === "pemba"
        ? {
            filter:
              "invert(1) brightness(1.25) contrast(1.15) drop-shadow(0 0 4px rgba(255,255,255,0.3))"
          }
        : finishMode === "urucum"
        ? {
            filter:
              "invert(1) sepia(1) saturate(6.5) hue-rotate(338deg) brightness(0.95) drop-shadow(0 0 6px rgba(239,68,68,0.55))"
          }
        : {
            filter: "contrast(1.45) brightness(0.88) drop-shadow(0 1px 1px rgba(120,53,15,0.2))"
          };

    return (
      <div
        className={`relative rounded-2xl border flex items-center justify-center overflow-hidden select-none transition-all duration-200 shrink-0 ${dimensions} ${containerStyles}`}
      >
        {/* Subtle sacred geometry ring */}
        <div
          className={`absolute inset-1.5 rounded-xl border pointer-events-none ${
            finishMode === "gold"
              ? "border-amber-500/20"
              : finishMode === "pemba"
              ? "border-stone-500/20"
              : finishMode === "urucum"
              ? "border-red-500/25"
              : "border-red-900/25"
          }`}
        />
        {size === "lg" && (
          <div
            className={`absolute inset-3 rounded-full border border-dashed pointer-events-none ${
              finishMode === "gold"
                ? "border-amber-500/15"
                : finishMode === "pemba"
                ? "border-stone-400/15"
                : finishMode === "urucum"
                ? "border-red-500/20"
                : "border-red-900/20"
            }`}
          />
        )}
        <img
          src={sym.file}
          alt={`Selo Sagrado ${sym.name}`}
          referrerPolicy="no-referrer"
          style={imgFilterStyle}
          className="w-full h-full object-contain relative z-10 transition-transform duration-200"
          onError={(e) => {
            (e.currentTarget as HTMLElement).style.display = "none";
          }}
        />
      </div>
    );
  };

  return (
    <div id="tab-symbology-ancestral" className="space-y-8">
      {/* Top Institutional Hero Banner */}
      <div className="bg-zinc-950 border border-zinc-800/90 rounded-2xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-zinc-800/80 pb-8">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-500">
              <span>Simbologia Sagrada</span>
              <span aria-hidden="true">·</span>
              <span>Grafismo Originário</span>
              <span aria-hidden="true">·</span>
              <span>Pemba & Ferro Forjado</span>
              <span aria-hidden="true">·</span>
              <span>Linhagem Ka'auna</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-100 tracking-wide leading-tight">
              A Verdadeira Arte dos Ancestrais & Os Símbolos de Poder Ypykuéra
            </h2>
            <p className="text-stone-300 text-sm md:text-base font-serif leading-relaxed">
              Acervo magistral sobre a escrita mágica dos povos originários de Pindorama (Jenipapo, Urucum e Tabatinga), a ciência da Pemba Bantu-Kongo, as 7 Cores de Pigmentos Sagrados, a forja do Ferro de Assentamento (Nganga), as 7 Matrizes de Pontos Riscados dos Reinos e os 22 Grafismos Autorais Ypykuéra.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <button
              onClick={() => setSubView("treatise")}
              className={`px-5 py-3 rounded-xl text-xs md:text-sm font-semibold cursor-pointer transition-all flex items-center gap-2.5 whitespace-nowrap border ${
                subView === "treatise"
                  ? "bg-amber-500 text-black border-amber-400 shadow-lg font-bold"
                  : "bg-zinc-900 text-stone-200 border-zinc-800 hover:border-amber-500/40"
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>1. Arte Ancestral & 7 Pembas (8 Capítulos)</span>
            </button>
            <button
              onClick={() => setSubView("pontos")}
              className={`px-5 py-3 rounded-xl text-xs md:text-sm font-semibold cursor-pointer transition-all flex items-center gap-2.5 whitespace-nowrap border ${
                subView === "pontos"
                  ? "bg-amber-500 text-black border-amber-400 shadow-lg font-bold"
                  : "bg-zinc-900 text-stone-200 border-zinc-800 hover:border-amber-500/40"
              }`}
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>2. Tridentes, Firmas dos 7 Reinos & Pemba</span>
            </button>
            <button
              onClick={() => setSubView("catalog")}
              className={`px-5 py-3 rounded-xl text-xs md:text-sm font-semibold cursor-pointer transition-all flex items-center gap-2.5 whitespace-nowrap border ${
                subView === "catalog"
                  ? "bg-amber-500 text-black border-amber-400 shadow-lg font-bold"
                  : "bg-zinc-900 text-stone-200 border-zinc-800 hover:border-amber-500/40"
              }`}
            >
              <FlamingSevenStar size={16} showBorder={false} className="shrink-0" />
              <span>3. Galeria & Alquimia dos 22 Selos</span>
            </button>
          </div>
        </div>

        {/* Summary Quick Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-6">
          <div className="bg-black/60 border border-zinc-800/80 rounded-xl p-3 text-center">
            <span className="text-lg md:text-xl font-serif font-bold text-amber-400 block">8 Capítulos</span>
            <span className="text-[11px] font-mono text-stone-400">Tratado de Arte Ancestral</span>
          </div>
          <div className="bg-black/60 border border-zinc-800/80 rounded-xl p-3 text-center">
            <span className="text-lg md:text-xl font-serif font-bold text-amber-400 block">7 Pigmentos</span>
            <span className="text-[11px] font-mono text-stone-400">Pembas, Urucum, Carvão & Tuia</span>
          </div>
          <div className="bg-black/60 border border-zinc-800/80 rounded-xl p-3 text-center">
            <span className="text-lg md:text-xl font-serif font-bold text-amber-400 block">8 Tridentes</span>
            <span className="text-[11px] font-mono text-stone-400">& 7 Firmas Matrizes de Reino</span>
          </div>
          <div className="bg-black/60 border border-zinc-800/80 rounded-xl p-3 text-center">
            <span className="text-lg md:text-xl font-serif font-bold text-amber-400 block">22 Elementos</span>
            <span className="text-[11px] font-mono text-stone-400">Gramática de Pontos Riscados</span>
          </div>
          <div className="bg-black/60 border border-zinc-800/80 rounded-xl p-3 text-center col-span-2 sm:col-span-1">
            <span className="text-lg md:text-xl font-serif font-bold text-amber-400 block">22 Selos</span>
            <span className="text-[11px] font-mono text-stone-400">& 11 Cruzamentos Alquímicos</span>
          </div>
        </div>
      </div>

      {/* VIEW 1: TREATISE ON ANCESTRAL ART, GEOMETRIC STROKES & 7 SACRED PIGMENTS */}
      {subView === "treatise" && (
        <div className="space-y-8">
          {/* Quick Jump Index for the 8 Treatise Chapters */}
          <div className="bg-zinc-950 border border-amber-500/30 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-500" />
                <span>Sumário Direto — Os 8 Fundamentos da Arte Ancestral & Simbologia de Quimbanda</span>
              </div>
              <span className="text-[11px] font-mono text-stone-400">
                Clique em qualquer capítulo para saltar diretamente
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {symbologyTreatiseSections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => {
                    const el = document.getElementById(`symbology-sec-${sec.id}`);
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="text-left p-3 rounded-xl bg-black/70 hover:bg-amber-500/10 border border-zinc-800 hover:border-amber-500/40 transition-all cursor-pointer space-y-1"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                    Capítulo {sec.numeral}
                  </span>
                  <span className="text-xs font-serif font-bold text-stone-100 line-clamp-2 leading-snug">
                    {sec.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Geometric Anatomy of the Ancestral Stroke */}
          <div className="bg-zinc-950 border border-zinc-800/90 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="border-b border-zinc-800 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-amber-500 mb-1">
                  Alfabeto Geométrico do Sangue Antigo
                </div>
                <h3 className="text-2xl font-serif text-stone-100">
                  As 6 Matrizes do Traço Mágico (Grafismo Indígena & Pemba Bantu)
                </h3>
              </div>
              <p className="text-xs text-stone-400 font-serif italic max-w-md">
                Todo ponto riscado, pintura ritual de jenipapo/urucum ou selo de poder é construído pela combinação destas seis leis geométricas ancestrais:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {geometricStrokePrinciples.map((stroke) => (
                <div
                  key={stroke.id}
                  className="bg-black/70 border border-zinc-800/90 hover:border-amber-500/40 rounded-xl p-5 flex flex-col justify-between space-y-4 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400">
                        <svg
                          width="34"
                          height="34"
                          viewBox="0 0 40 40"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d={stroke.svgPath} />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-base font-serif font-semibold text-stone-100 leading-snug">
                          {stroke.name}
                        </h4>
                        <div className="text-[11px] font-mono text-amber-400/90 mt-0.5">
                          {stroke.indigenousTerm} · {stroke.bantuTerm}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-stone-300 font-serif leading-relaxed">
                      {stroke.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-900 text-xs">
                    <span className="text-amber-500 font-mono uppercase text-[10px] font-semibold block mb-1">
                      Função na Magia & Quimbanda:
                    </span>
                    <p className="text-stone-200 font-serif italic leading-relaxed">
                      {stroke.magicalFunction}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NEW SECTION: THE 7 SACRED PIGMENTS & PEMBA COLORS */}
          <div className="bg-zinc-950 border border-amber-500/35 rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl">
            <div className="border-b border-zinc-800 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-amber-500 mb-1">
                  Alquimia Material do Traço · Matéria Viva
                </div>
                <h3 className="text-2xl md:text-3xl font-serif text-stone-100">
                  Os 7 Pigmentos Sagrados & As Cores da Pemba na Quimbanda
                </h3>
              </div>
              <p className="text-xs text-stone-400 font-serif italic max-w-md">
                A substância mineral, vegetal ou ígnea com que o símbolo é traçado define qual corrente de Ku-Mpemba e qual Reino responde imediatamente:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {sacredPigments7.map((pig) => (
                <div
                  key={pig.id}
                  className="bg-black/75 border border-zinc-800/90 hover:border-amber-500/40 rounded-2xl p-5 md:p-6 flex flex-col justify-between space-y-4 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-3.5">
                      <div
                        className="w-11 h-11 rounded-xl border-2 border-amber-500/40 shrink-0 shadow-lg mt-0.5"
                        style={{ backgroundColor: pig.colorHex }}
                      />
                      <div>
                        <span className={`inline-block text-[10px] font-mono px-2.5 py-0.5 rounded border mb-1 ${pig.badgeClass}`}>
                          {pig.indigenousAndBantuName}
                        </span>
                        <h4 className="text-lg font-serif font-bold text-stone-100 leading-snug">
                          {pig.name}
                        </h4>
                      </div>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-3 text-xs font-serif text-stone-300">
                      <strong className="text-amber-400 font-mono uppercase text-[10px] block mb-0.5">
                        Composição Tradicional & Origem:
                      </strong>
                      {pig.materialOrigin}
                    </div>

                    <p className="text-xs md:text-sm text-stone-200 font-serif leading-relaxed">
                      {pig.spiritualEssence}
                    </p>

                    <div className="bg-amber-950/15 border border-amber-500/30 rounded-xl p-3 text-xs font-serif text-stone-200">
                      <strong className="text-amber-300 font-mono uppercase text-[10px] block mb-0.5">
                        Quando Riscar & Aplicação Prática:
                      </strong>
                      {pig.whenToUse}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-zinc-900 space-y-2 text-xs font-serif">
                    <div>
                      <strong className="text-stone-300 font-mono uppercase text-[10px] mr-1.5">
                        Reinos Regentes:
                      </strong>
                      <span className="text-amber-300">{pig.rulingKingdoms}</span>
                    </div>
                    <div className="text-red-300/90 bg-red-950/20 border border-red-900/40 rounded-lg p-2.5 text-[11px]">
                      <strong className="font-mono uppercase text-[10px] text-red-400 block">
                        Preceito & Tabu Litúrgico:
                      </strong>
                      {pig.prohibitionOrTaboo}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* The 8 Treatise Chapters on Ancestral Art */}
          <div className="space-y-6">
            {symbologyTreatiseSections.map((sec) => (
              <article
                key={sec.id}
                id={`symbology-sec-${sec.id}`}
                className="bg-zinc-950 border border-zinc-800/90 rounded-2xl p-6 md:p-10 space-y-6 shadow-xl scroll-mt-24"
              >
                <div className="border-b border-zinc-800 pb-5 flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="text-xs font-mono uppercase tracking-widest text-amber-500">
                      Fundamento Simbólico {sec.numeral} de VIII
                    </div>
                    <h3 className="text-2xl md:text-3xl font-serif text-stone-100 leading-snug">
                      {sec.title}
                    </h3>
                    <p className="text-sm text-stone-400 font-serif italic">
                      {sec.subtitle}
                    </p>
                  </div>

                  {isAdmin && onAdminCopy && (
                    <button
                      onClick={() => {
                        const text = `${sec.title}\n${sec.subtitle}\n\n"${sec.epigraph}" — ${sec.epigraphAuthor}\n\n${sec.paragraphs.join("\n\n")}`;
                        onAdminCopy(text, `Seção "${sec.title}" copiada!`);
                      }}
                      className="px-3 py-1.5 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 rounded-lg text-xs font-mono text-amber-300 flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Seção</span>
                    </button>
                  )}
                </div>

                {/* Editorial Pull Quote */}
                <blockquote className="border-l-2 border-amber-500/70 pl-5 py-1 my-4 bg-black/40 rounded-r-xl p-4">
                  <p className="text-base md:text-lg font-serif italic text-amber-200/95 leading-relaxed">
                    “{sec.epigraph}”
                  </p>
                  <footer className="text-xs font-mono text-stone-400 mt-2">
                    — {sec.epigraphAuthor}
                  </footer>
                </blockquote>

                {/* Body Prose with Editorial Drop Cap on First Paragraph */}
                <div className="space-y-4 text-stone-200 font-serif text-base leading-relaxed max-w-4xl">
                  {sec.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? "first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-amber-400 first-letter:float-left first-letter:mr-3 first-letter:mt-0.5"
                          : ""
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {/* Key Concepts Grid */}
                <div className="pt-4 border-t border-zinc-900">
                  <div className="text-xs font-mono uppercase tracking-wider text-amber-500 mb-3">
                    Conceitos-Chave da Tradição Ancestral
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {sec.keyPrinciples.map((kp, idx) => (
                      <div
                        key={idx}
                        className="bg-black/60 border border-zinc-800/80 rounded-xl p-4 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <strong className="text-amber-300 font-serif text-base">
                            {kp.term}
                          </strong>
                          <span className="text-[11px] font-mono text-stone-400">
                            {kp.origin}
                          </span>
                        </div>
                        <p className="text-xs md:text-sm text-stone-300 font-serif leading-relaxed">
                          {kp.definition}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Call to Action to open Pontos Riscados or the 22 Symbols Catalog */}
          <div className="bg-gradient-to-r from-zinc-950 via-amber-950/25 to-zinc-950 border border-amber-500/40 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <h4 className="text-xl md:text-2xl font-serif text-amber-300">
                Explorar a Ciência dos Pontos Riscados e os 22 Grafismos Autorais
              </h4>
              <p className="text-xs md:text-sm text-stone-300 font-serif">
                Estude abaixo as 8 matrizes de Tridentes, as 7 Firmas Matrizes dos Reinos, os 22 elementos de Pontos Riscados e a Galeria dos 22 Selos Ypykuéra.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setSubView("pontos");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="px-5 py-3 bg-zinc-900 hover:bg-zinc-800 border border-amber-500/50 text-amber-300 font-bold rounded-xl text-sm transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap shadow-lg"
              >
                <Compass className="w-4 h-4" />
                <span>Ver Tridentes & Firmas dos 7 Reinos</span>
              </button>
              <button
                onClick={() => {
                  setSubView("catalog");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl text-sm transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap shadow-lg"
              >
                <FlamingSevenStar size={16} showBorder={false} />
                <span>Abrir Galeria dos 22 Selos</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 1B / 2: TRIDENTES, FIRMAS MATRIZES DOS 7 REINOS & PONTOS RISCADOS */}
      {(subView === "treatise" || subView === "pontos") && (
        <div className="space-y-8">
          {/* Header Banner: Ciência Ancestral — Sabedoria Herdada pelo Grande Marabô */}
          <div className="bg-zinc-950 border border-amber-500/40 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6">
            <div className="border-b border-zinc-800 pb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="text-xs font-mono uppercase tracking-widest text-amber-500">
                  Ciência Ancestral · Sabedoria Herdada pelo Grande Marabô
                </div>
                <h3 className="text-2xl md:text-3xl font-serif text-stone-100 leading-tight">
                  Tratado de Identificação dos Tridentes e Simbologia dos Pontos Riscados
                </h3>
                <p className="text-sm md:text-base text-stone-300 font-serif leading-relaxed">
                  Guia completo de conhecimento e identificação das firmas de Quimbanda: o significado exato do <strong className="text-amber-300">Tridente Quadrado</strong> (polaridade masculina / Exu), do <strong className="text-amber-300">Tridente Redondo</strong> (polaridade feminina / Pombagira), das hastes em V, Duplas, Triplas (Candelabro de 9 Pontas) e Armadas, além das 7 Firmas Matrizes de cada Reino.
                </p>
              </div>
              {isAdmin && onAdminCopy && (
                <button
                  onClick={() => {
                    const text = tridentTypologies
                      .map(
                        (t) =>
                          `${t.name} (${t.subtitle})\nPolaridade: ${t.polarity}\nGeometria: ${t.geometryDescription}\nSignificado: ${t.esotericMeaning}\nIdentificação: ${t.identificationKey}\nLinhagens: ${t.associatedLineages}`
                      )
                      .join("\n\n---\n\n");
                    onAdminCopy(text, "Tratado dos Tridentes copiado!");
                  }}
                  className="px-4 py-2 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 rounded-xl text-xs font-mono text-amber-300 flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar Tratado dos Tridentes</span>
                </button>
              )}
            </div>

            {/* PART 1: ANATOMIA E TIPOLOGIA DOS 8 TRIDENTES */}
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                    I. A Chave Mestra de Identificação
                  </span>
                  <h4 className="text-xl md:text-2xl font-serif text-stone-100">
                    Anatomia dos Tridentes: Quadrado, Redondo, em &ldquo;V&rdquo;, Duplo, Candelabro e Armado
                  </h4>
                </div>
                <span className="text-xs font-mono text-stone-400">
                  {tridentTypologies.length} Matrizes de Garfos na Pemba
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {tridentTypologies.map((trident) => (
                  <div
                    key={trident.id}
                    className="bg-black/80 border border-zinc-800/90 hover:border-amber-500/50 rounded-2xl p-6 flex flex-col justify-between space-y-5 transition-all shadow-lg"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        {/* Pemba Diagram SVG Box */}
                        <div className="w-20 h-20 rounded-2xl bg-zinc-950 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-400 shadow-[inset_0_0_20px_rgba(245,158,11,0.12)]">
                          <svg
                            width="56"
                            height="56"
                            viewBox="0 0 64 64"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            {trident.svgPaths.map((d, idx) => (
                              <path key={idx} d={d} />
                            ))}
                          </svg>
                        </div>

                        <div className="space-y-1">
                          <div className="inline-block px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-[11px] font-mono text-amber-300">
                            {trident.polarity}
                          </div>
                          <h5 className="text-lg md:text-xl font-serif font-bold text-stone-100">
                            {trident.name}
                          </h5>
                          <p className="text-xs font-serif italic text-stone-400">
                            {trident.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 text-xs md:text-sm font-serif leading-relaxed text-stone-300">
                        <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-xl p-3.5">
                          <strong className="text-amber-400 font-mono text-[11px] uppercase tracking-wider block mb-1">
                            Traçado Geométrico:
                          </strong>
                          {trident.geometryDescription}
                        </div>

                        <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-xl p-3.5 whitespace-pre-line">
                          <strong className="text-amber-400 font-mono text-[11px] uppercase tracking-wider block mb-1">
                            Fundamento e Significado Oculto:
                          </strong>
                          {trident.esotericMeaning}
                        </div>

                        <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-3.5">
                          <strong className="text-amber-300 font-mono text-[11px] uppercase tracking-wider block mb-1">
                            Chave de Identificação no Ponto Riscado:
                          </strong>
                          <span className="text-stone-200">{trident.identificationKey}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-800/80 text-xs font-serif text-stone-400">
                      <strong className="text-stone-200 font-mono uppercase text-[11px] mr-1.5">
                        Exemplos de Linhagens:
                      </strong>
                      {trident.associatedLineages}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PART 1.5 (NEW!): AS 7 MATRIZES DE PONTOS RISCADOS DOS 7 REINOS DA QUIMBANDA */}
          <div className="bg-zinc-950 border border-amber-500/40 rounded-2xl p-6 md:p-10 space-y-6 shadow-2xl">
            <div className="border-b border-zinc-800 pb-5 space-y-2">
              <div className="text-xs font-mono uppercase tracking-widest text-amber-500">
                II. Arquitetura Territorial de Chão · Os 7 Reinos na Pemba
              </div>
              <h3 className="text-2xl md:text-3xl font-serif text-stone-100">
                As 7 Matrizes de Pontos Riscados dos 7 Reinos da Quimbanda
              </h3>
              <p className="text-sm text-stone-400 font-serif max-w-3xl">
                Selecione qualquer um dos 7 Reinos abaixo para inspecionar o Ponto Riscado Matriz daquele território, sua leitura geométrica traço por traço e o protocolo tradicional de ativação com pemba, velas, bebida e fumo:
              </p>
            </div>

            {/* Selector Buttons for the 7 Kingdoms */}
            <div className="flex flex-wrap gap-2">
              {kingdomSignatureArchetypes7.map((kArch) => {
                const isSelected = activeKingdomSignature.kingdomId === kArch.kingdomId;
                return (
                  <button
                    key={kArch.id}
                    onClick={() => setSelectedKingdomPontoId(kArch.kingdomId)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all border ${
                      isSelected
                        ? "bg-amber-500 text-black border-amber-400 font-bold shadow-lg"
                        : "bg-black text-stone-300 border-zinc-800 hover:border-amber-500/40"
                    }`}
                  >
                    {kArch.kingdomName}
                  </button>
                );
              })}
            </div>

            {/* Active Kingdom Ponto Riscado Inspector Card */}
            <div className="bg-black/80 border border-amber-500/35 rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left SVG Tábua de Ponto Riscado */}
              <div className="lg:col-span-4 flex flex-col items-center space-y-3">
                <div className="w-56 h-56 md:w-64 md:h-64 rounded-full bg-zinc-950 border-2 border-amber-500/50 shadow-[inset_0_0_35px_rgba(245,158,11,0.16),0_0_30px_rgba(0,0,0,0.9)] flex items-center justify-center p-6 relative">
                  <div className="absolute inset-2 rounded-full border border-dashed border-amber-500/25 pointer-events-none" />
                  <svg
                    width="180"
                    height="180"
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-amber-400 drop-shadow-[0_0_6px_rgba(245,158,11,0.45)]"
                  >
                    {activeKingdomSignature.svgPaths.map((d, i) => (
                      <path key={i} d={d} />
                    ))}
                  </svg>
                </div>
                <span className="text-xs font-mono text-amber-400 text-center">
                  {activeKingdomSignature.kingdomName}
                </span>
                <button
                  onClick={() => onSelectKingdom(activeKingdomSignature.kingdomId)}
                  className="px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-mono flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <span>Ir para o Estudo deste Reino</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Right Breakdown */}
              <div className="lg:col-span-8 space-y-5">
                <div className="space-y-1 border-b border-zinc-800 pb-4">
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-400 block">
                    Coroa Regente: {activeKingdomSignature.rulingPair}
                  </span>
                  <h4 className="text-2xl font-serif font-bold text-stone-100">
                    {activeKingdomSignature.signatureTitle}
                  </h4>
                  <p className="text-xs md:text-sm font-serif italic text-stone-400">
                    {activeKingdomSignature.subtitle}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block">
                    Leitura Anatômica dos Traços na Tábua:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeKingdomSignature.geometryBreakdown.map((line, idx) => (
                      <div
                        key={idx}
                        className="bg-zinc-950 border border-zinc-800/90 rounded-xl p-3.5 text-xs font-serif text-stone-200 leading-relaxed"
                      >
                        <span className="text-amber-400 font-mono font-bold mr-1.5">
                          0{idx + 1}.
                        </span>
                        {line}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-4 text-xs font-serif space-y-1">
                    <strong className="text-amber-300 font-mono uppercase text-[11px] block">
                      Protocolo de Ativação Litúrgica:
                    </strong>
                    <p className="text-stone-200 leading-relaxed">
                      {activeKingdomSignature.activationProtocol}
                    </p>
                  </div>
                  <div className="bg-zinc-950 border border-zinc-800/90 rounded-xl p-4 text-xs font-serif space-y-1">
                    <strong className="text-amber-400 font-mono uppercase text-[11px] block">
                      Finalidade & Comando Mágico:
                    </strong>
                    <p className="text-stone-200 leading-relaxed">
                      {activeKingdomSignature.magicalPurpose}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PART 2: ENCICLOPÉDIA DOS 22 ELEMENTOS DOS PONTOS RISCADOS */}
          <div className="bg-zinc-950 border border-zinc-800/90 rounded-2xl p-6 md:p-10 space-y-6 shadow-2xl">
            <div className="border-b border-zinc-800 pb-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <div className="text-xs font-mono uppercase tracking-widest text-amber-500">
                  III. Gramática Visual da Pemba ({pontoRiscadoElements.length} Símbolos)
                </div>
                <h3 className="text-2xl md:text-3xl font-serif text-stone-100">
                  Toda a Simbologia dos Pontos Riscados (Formas, Cruzes, Armas e Astros)
                </h3>
                <p className="text-sm text-stone-400 font-serif">
                  Cada símbolo desenhado ao redor ou acoplado ao tridente revela o Reino, a arma espiritual e a natureza exata do trabalho ou da entidade que assina o ponto.
                </p>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-1.5">
                {pontoCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setPontoCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer transition-all border ${
                      pontoCategoryFilter === cat
                        ? "bg-amber-500 text-black border-amber-400 font-bold"
                        : "bg-black text-stone-300 border-zinc-800 hover:border-amber-500/40"
                    }`}
                  >
                    {cat === "all" ? `Todos os Símbolos (${pontoRiscadoElements.length})` : cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredPontoElements.map((item) => (
                <div
                  key={item.id}
                  className="bg-black/75 border border-zinc-800/90 hover:border-amber-500/40 rounded-2xl p-5 md:p-6 flex flex-col justify-between space-y-4 transition-all"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-zinc-950 border border-amber-500/35 flex items-center justify-center shrink-0 text-amber-400">
                        <svg
                          width="44"
                          height="44"
                          viewBox="0 0 64 64"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          {item.svgPaths.map((d, idx) => (
                            <path key={idx} d={d} />
                          ))}
                        </svg>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                          {item.category}
                        </span>
                        <h4 className="text-lg font-serif font-bold text-stone-100 leading-snug">
                          {item.name}
                        </h4>
                        <p className="text-xs font-serif italic text-stone-400">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-stone-300 font-serif leading-relaxed whitespace-pre-line">
                      {item.meaning}
                    </p>

                    <div className="bg-zinc-950 border border-zinc-800/90 rounded-xl p-3.5 text-xs font-serif text-stone-300">
                      <strong className="text-amber-300 font-mono uppercase text-[11px] block mb-1">
                        Como Identificar na Leitura do Ponto:
                      </strong>
                      {item.howToIdentify}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-zinc-900 text-xs font-serif text-stone-400">
                    <strong className="text-stone-200 font-mono uppercase text-[11px] mr-1.5">
                      Reinos & Entidades Associadas:
                    </strong>
                    {item.kingdomsAndEntities}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PART 3: MÉTODO DE 5 PASSOS PARA LEITURA DE PONTOS RISCADOS (CIÊNCIA ANCESTRAL — SABEDORIA HERDADA PELO GRANDE MARABÔ) */}
          <div className="bg-zinc-950 border border-amber-500/35 rounded-2xl p-6 md:p-10 space-y-6 shadow-2xl">
            <div className="border-b border-zinc-800 pb-4">
              <div className="text-xs font-mono uppercase tracking-widest text-amber-500 mb-1">
                IV. Método Prático de Leitura e Diagnóstico · Ciência Ancestral Herdada pelo Grande Marabô
              </div>
              <h3 className="text-2xl md:text-3xl font-serif text-stone-100">
                Como Ler e Identificar Qualquer Ponto Riscado em 5 Passos
              </h3>
              <p className="text-sm text-stone-400 font-serif mt-1">
                O protocolo tradicional ensinado aos iniciados para decifrar a assinatura e a operação de um espírito através do ponto riscado:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {pontoReadingSteps.map((st) => (
                <div
                  key={st.stepNumber}
                  className="bg-black/80 border border-zinc-800/90 rounded-xl p-5 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-500 text-black font-mono font-bold text-sm flex items-center justify-center">
                      {st.stepNumber}
                    </div>
                    <h4 className="text-base font-serif font-bold text-stone-100 leading-snug">
                      {st.title}
                    </h4>
                    <p className="text-xs font-serif italic text-amber-300/90">
                      {st.question}
                    </p>
                    <p className="text-xs text-stone-300 font-serif leading-relaxed">
                      {st.instruction}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-zinc-900 text-[11px] font-serif text-stone-400">
                    <strong className="text-amber-400 font-mono uppercase block mb-0.5">
                      Exemplo Prático:
                    </strong>
                    {st.example}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: THE 22 SACRED SYMBOLS CATALOG, INSPECTOR & ALCHEMICAL SYNERGY COMBOS */}
      {subView === "catalog" && (
        <div className="space-y-8">
          {/* Control Bar: Search, Category, Visual Finish & Layout Mode */}
          <div className="bg-zinc-950 border border-zinc-800/90 rounded-2xl p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar selo por nome Tupi (Tatá, Ka'a, Iaguara, Kuia...), elemento ou função..."
                  className="w-full bg-black border border-zinc-800 text-stone-200 text-sm pl-10 pr-4 py-2.5 rounded-xl focus:outline-none focus:border-amber-500/60"
                />
              </div>

              {/* Visual Finish Selector (4 Pigmentos Rituais) */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-stone-400 mr-1 flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-amber-500" />
                  Pigmento Ritual:
                </span>
                <div className="flex flex-wrap items-center gap-1 bg-black p-1 rounded-xl border border-zinc-800">
                  <button
                    onClick={() => setFinishMode("gold")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                      finishMode === "gold"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        : "text-stone-400 hover:text-stone-200"
                    }`}
                  >
                    Ouro na Obsidiana
                  </button>
                  <button
                    onClick={() => setFinishMode("pemba")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                      finishMode === "pemba"
                        ? "bg-stone-200/15 text-white border border-stone-400/40"
                        : "text-stone-400 hover:text-stone-200"
                    }`}
                  >
                    Pemba Branca
                  </button>
                  <button
                    onClick={() => setFinishMode("urucum")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                      finishMode === "urucum"
                        ? "bg-red-600/25 text-red-300 border border-red-500/50"
                        : "text-stone-400 hover:text-stone-200"
                    }`}
                  >
                    Urucum & Menga
                  </button>
                  <button
                    onClick={() => setFinishMode("jenipapo")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                      finishMode === "jenipapo"
                        ? "bg-[#f4ebd9] text-stone-900 font-semibold"
                        : "text-stone-400 hover:text-stone-200"
                    }`}
                  >
                    Jenipapo & Pergaminho
                  </button>
                </div>

                {/* Layout Toggle */}
                <div className="flex items-center gap-1 bg-black p-1 rounded-xl border border-zinc-800">
                  <button
                    onClick={() => setCatalogLayout("inspector")}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                      catalogLayout === "inspector"
                        ? "bg-zinc-800 text-amber-300"
                        : "text-stone-400 hover:text-stone-200"
                    }`}
                    title="Estudo Detalhado"
                  >
                    <Columns className="w-3.5 h-3.5" />
                    <span>Estudo</span>
                  </button>
                  <button
                    onClick={() => setCatalogLayout("grid")}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                      catalogLayout === "grid"
                        ? "bg-zinc-800 text-amber-300"
                        : "text-stone-400 hover:text-stone-200"
                    }`}
                    title="Painel Completo dos 22 Selos"
                  >
                    <Grid className="w-3.5 h-3.5" />
                    <span>Painel 22</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-900">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors whitespace-nowrap border ${
                    selectedCategory === cat
                      ? "bg-amber-500/15 text-amber-300 border-amber-500/40"
                      : "bg-black text-stone-400 border-zinc-800 hover:text-stone-200"
                  }`}
                >
                  {cat === "all" ? "Todas as Correntes (22 Selos)" : cat}
                </button>
              ))}
            </div>
          </div>

          {catalogLayout === "inspector" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Scrollable List of the 22 Symbols */}
              <div className="lg:col-span-4 bg-zinc-950 border border-zinc-800/90 rounded-2xl p-4 space-y-2 max-h-[780px] overflow-y-auto">
                <div className="px-2 py-1 text-xs font-mono uppercase tracking-wider text-stone-400 flex items-center justify-between">
                  <span>Selos de Energia ({filteredSymbols.length})</span>
                  <span className="text-amber-500/80">Clique para inspecionar</span>
                </div>
                {filteredSymbols.map((sym) => {
                  const isSelected = activeSymbol.id === sym.id;
                  return (
                    <button
                      key={sym.id}
                      onClick={() => setSelectedSymbolId(sym.id)}
                      className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-3 border ${
                        isSelected
                          ? "bg-amber-500/10 border-amber-500/50 text-stone-100 shadow-md"
                          : "bg-black/50 border-zinc-900 hover:bg-zinc-900/70 text-stone-300"
                      }`}
                    >
                      {renderEnhancedSymbolFrame(sym, "sm")}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif font-bold text-sm text-amber-300 truncate">
                            {String(sym.number).padStart(2, "0")}. {sym.name}
                          </span>
                          <span className="text-[10px] font-mono text-stone-400 shrink-0">
                            {sym.category.split(" ")[0]}
                          </span>
                        </div>
                        <p className="text-xs text-stone-400 truncate mt-0.5 font-serif">
                          {sym.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Deep Museum-Grade Symbol Study */}
              <div className="lg:col-span-8 bg-zinc-950 border border-zinc-800/90 rounded-2xl p-6 md:p-8 space-y-8 shadow-2xl">
                {/* Symbol Header + Artwork Frame */}
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8 border-b border-zinc-800 pb-8">
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    {renderEnhancedSymbolFrame(activeSymbol, "lg")}
                    <span className="text-[11px] font-mono text-stone-400">
                      Selo Autoral #{String(activeSymbol.number).padStart(2, "0")} · {activeSymbol.name}
                    </span>
                  </div>

                  <div className="space-y-3 flex-1 text-center md:text-left">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs font-mono text-amber-400">
                      <span>Selo de Energia #{String(activeSymbol.number).padStart(2, "0")}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeSymbol.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeSymbol.element}</span>
                    </div>

                    <div className="flex flex-wrap items-center justify-center md:justify-start justify-between gap-3">
                      <h3 className="text-3xl md:text-4xl font-serif text-stone-100 font-bold tracking-wide">
                        {activeSymbol.name}
                      </h3>
                      {isAdmin && onAdminCopy && (
                        <button
                          onClick={() => {
                            const txt = `SELO YPYKUÉRA #${activeSymbol.number}: ${activeSymbol.name}\n${activeSymbol.subtitle}\nEtimologia: ${activeSymbol.tupiEtymology}\nElemento: ${activeSymbol.element}\n\nCorrente de Energia em Comum:\n${activeSymbol.commonEnergy}\n\nAnatomia Gráfica & Traçado:\n${activeSymbol.graphicAnatomy}\n\nRaiz na Arte Ancestral:\n${activeSymbol.ancestralArtRoot}\n\nAplicação Ritual:\n${activeSymbol.ritualApplication}\n\nChamada: "${activeSymbol.invocationMantra}"`;
                            onAdminCopy(txt, `Selo ${activeSymbol.name} copiado!`);
                          }}
                          className="px-3 py-1.5 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 rounded-lg text-xs font-mono text-amber-300 flex items-center gap-1.5 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar Ficha</span>
                        </button>
                      )}
                    </div>

                    <p className="text-base md:text-lg font-serif italic text-amber-200/90">
                      {activeSymbol.subtitle}
                    </p>

                    <div className="bg-black/60 border border-zinc-800/80 rounded-xl p-3.5 text-left">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">
                        Raiz Etimológica Tupi-Ancestral:
                      </span>
                      <p className="text-xs md:text-sm font-mono text-amber-300 mt-0.5">
                        {activeSymbol.tupiEtymology}
                      </p>
                    </div>

                    {/* Invocation Mantra */}
                    <div className="border-l-2 border-amber-500 pl-4 py-1 text-left">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-500 block">
                        Chave Vocal de Sintonia:
                      </span>
                      <p className="text-sm md:text-base font-serif italic text-stone-100 mt-0.5">
                        “{activeSymbol.invocationMantra}”
                      </p>
                    </div>
                  </div>
                </div>

                {/* Detailed Study Sections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-black/60 border border-zinc-800/80 rounded-xl p-5 space-y-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                      1. Espíritos em Comum Energia (Corrente)
                    </div>
                    <p className="text-sm text-stone-200 font-serif leading-relaxed">
                      {activeSymbol.commonEnergy}
                    </p>
                  </div>

                  <div className="bg-black/60 border border-zinc-800/80 rounded-xl p-5 space-y-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                      2. Anatomia Gráfica & Geometria Oculta
                    </div>
                    <p className="text-sm text-stone-200 font-serif leading-relaxed">
                      {activeSymbol.graphicAnatomy}
                    </p>
                  </div>

                  <div className="bg-black/60 border border-zinc-800/80 rounded-xl p-5 space-y-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                      3. Herança na Arte dos Ancestrais
                    </div>
                    <p className="text-sm text-stone-200 font-serif leading-relaxed">
                      {activeSymbol.ancestralArtRoot}
                    </p>
                  </div>

                  <div className="bg-black/60 border border-zinc-800/80 rounded-xl p-5 space-y-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                      4. Uso como Selo & Aplicação Mágica
                    </div>
                    <p className="text-sm text-stone-200 font-serif leading-relaxed">
                      {activeSymbol.ritualApplication}
                    </p>
                  </div>
                </div>

                {/* Active Symbol Synergy Combos */}
                {activeSymbolCombos.length > 0 && (
                  <div className="bg-amber-950/15 border border-amber-500/35 rounded-2xl p-5 space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-2">
                      <FlamingSevenStar size={16} showBorder={false} />
                      <span>Cruzamentos Alquímicos Diretos com {activeSymbol.name}:</span>
                    </div>
                    {activeSymbolCombos.map((combo) => {
                      const partnerId = combo.seal1Id === activeSymbol.id ? combo.seal2Id : combo.seal1Id;
                      const partnerSym = sacredSymbols22.find((s) => s.id === partnerId);
                      return (
                        <div key={combo.id} className="bg-black/70 border border-zinc-800 rounded-xl p-4 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-serif font-bold text-amber-300">
                              {combo.formula} — {combo.title}
                            </span>
                            {partnerSym && (
                              <button
                                onClick={() => setSelectedSymbolId(partnerSym.id)}
                                className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-[11px] font-mono text-amber-300 cursor-pointer"
                              >
                                Inspecionar {partnerSym.name} →
                              </button>
                            )}
                          </div>
                          <p className="text-xs text-stone-200 font-serif leading-relaxed">
                            {combo.purpose}
                          </p>
                          <p className="text-xs text-stone-300 font-serif leading-relaxed bg-zinc-950 p-3 rounded-lg border border-zinc-800/80">
                            <strong className="text-amber-400 font-mono uppercase text-[10px] block mb-0.5">
                              Modo de Execução Ritual:
                            </strong>
                            {combo.ritualExecution}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Resonance with the 7 Kingdoms */}
                <div className="pt-4 border-t border-zinc-800 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold flex items-center gap-1.5">
                      <Compass className="w-4 h-4" />
                      Ressonância Territorial nos 7 Reinos da Quimbanda:
                    </span>
                    <span className="text-xs text-stone-400 font-serif italic">
                      Clique em um Reino para estudar seu território soberano
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {activeSymbol.kingdomResonance.map((kId) => {
                      const meta = KINGDOM_BADGE_META[kId] || {
                        label: kId,
                        textClass: "text-amber-300",
                        borderClass: "border-amber-700/50"
                      };
                      return (
                        <button
                          key={kId}
                          onClick={() => onSelectKingdom(kId)}
                          className={`px-3.5 py-2 rounded-xl bg-black border text-xs font-semibold cursor-pointer transition-all flex items-center gap-2 whitespace-nowrap ${meta.textClass} ${meta.borderClass}`}
                        >
                          <span>{meta.label}</span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-75" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Full 22-Symbol Museum Grid View */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredSymbols.map((sym) => (
                <div
                  key={sym.id}
                  onClick={() => {
                    setSelectedSymbolId(sym.id);
                    setCatalogLayout("inspector");
                  }}
                  className="bg-zinc-950 border border-zinc-800/90 hover:border-amber-500/50 rounded-2xl p-6 flex flex-col items-center text-center space-y-4 cursor-pointer transition-all shadow-xl group"
                >
                  {renderEnhancedSymbolFrame(sym, "md")}
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono text-amber-500">
                      Selo #{String(sym.number).padStart(2, "0")} · {sym.category}
                    </div>
                    <h4 className="text-xl font-serif font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                      {sym.name}
                    </h4>
                    <p className="text-xs font-serif italic text-amber-200/80">
                      {sym.subtitle}
                    </p>
                  </div>
                  <p className="text-xs text-stone-300 font-serif leading-relaxed line-clamp-3">
                    {sym.commonEnergy}
                  </p>
                  <span className="text-xs font-mono text-amber-400 group-hover:underline pt-1">
                    Abrir Estudo do Símbolo →
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* COMPLETE ALCHEMICAL SYNERGIES OF THE 22 SEALS */}
          <div className="bg-zinc-950 border border-amber-500/35 rounded-2xl p-6 md:p-10 space-y-6 shadow-2xl">
            <div className="border-b border-zinc-800 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-amber-500 mb-1">
                  Magia Composta · Escrita Conjugada Ypykuéra
                </div>
                <h3 className="text-2xl md:text-3xl font-serif text-stone-100">
                  As 11 Alquimias e Cruzamentos dos 22 Selos de Poder
                </h3>
              </div>
              <p className="text-xs text-stone-400 font-serif italic max-w-md">
                Como conjugar dois Grafismos Autorais Ypykuéra na mesma tábua, alguidar ou patuá para operações completas de guerra, fortuna, cura, sedução e firmeza:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {sealSynergyCombos.map((combo) => {
                const s1 = sacredSymbols22.find((s) => s.id === combo.seal1Id);
                const s2 = sacredSymbols22.find((s) => s.id === combo.seal2Id);
                return (
                  <div
                    key={combo.id}
                    className="bg-black/80 border border-zinc-800/90 hover:border-amber-500/40 rounded-2xl p-5 md:p-6 flex flex-col justify-between space-y-4 transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          {s1 && (
                            <button
                              onClick={() => {
                                setSelectedSymbolId(s1.id);
                                setCatalogLayout("inspector");
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="cursor-pointer"
                              title={`Ver ${s1.name}`}
                            >
                              {renderEnhancedSymbolFrame(s1, "sm")}
                            </button>
                          )}
                          <span className="text-amber-400 font-mono font-bold text-lg">+</span>
                          {s2 && (
                            <button
                              onClick={() => {
                                setSelectedSymbolId(s2.id);
                                setCatalogLayout("inspector");
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="cursor-pointer"
                              title={`Ver ${s2.name}`}
                            >
                              {renderEnhancedSymbolFrame(s2, "sm")}
                            </button>
                          )}
                        </div>
                        <span className="text-[11px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-lg font-bold">
                          {combo.formula}
                        </span>
                      </div>

                      <h4 className="text-lg font-serif font-bold text-stone-100">
                        {combo.title}
                      </h4>

                      <p className="text-xs md:text-sm text-stone-300 font-serif leading-relaxed">
                        {combo.purpose}
                      </p>

                      <div className="bg-zinc-950 border border-zinc-800/90 rounded-xl p-3.5 text-xs font-serif text-stone-300">
                        <strong className="text-amber-400 font-mono uppercase text-[10px] block mb-1">
                          Execução no Chão / Alguidar:
                        </strong>
                        {combo.ritualExecution}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-900 text-xs font-serif italic text-amber-200/90">
                      <strong className="text-amber-500 font-mono not-italic uppercase text-[10px] block mb-0.5">
                        Reza de Ativação do Par:
                      </strong>
                      “{combo.invocation}”
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
