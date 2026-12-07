import React, { useState } from "react";
import {
  BookOpen,
  Compass,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Search
} from "lucide-react";
import { FlamingSevenStar } from './FlamingSevenStar';
import {
  caidasDefinitions,
  oracleKingdoms,
  getKingdomCombinationByKeys
} from "../data/oracle";
import { kingdomCombinations21 } from "../data/kingdoms";

interface OracleStudyGuideProps {
  initialCaida?: number | null;
  onGoToRitual?: () => void;
}

export const OracleStudyGuide: React.FC<OracleStudyGuideProps> = ({
  initialCaida = 1,
  onGoToRitual
}) => {
  const [selectedCaidaNumber, setSelectedCaidaNumber] = useState<number>(
    initialCaida || 1
  );
  const [studyK1, setStudyK1] = useState<string>("encruzilhada");
  const [studyK2, setStudyK2] = useState<string>("lira");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const activeCaida =
    caidasDefinitions.find((c) => c.id === selectedCaidaNumber) ||
    caidasDefinitions[0];

  const activeCombo = getKingdomCombinationByKeys(studyK1, studyK2);

  const filteredCombos = kingdomCombinations21.filter((c) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      c.title.toLowerCase().includes(q) ||
      c.formula.toLowerCase().includes(q) ||
      c.summary.toLowerCase().includes(q) ||
      c.love.toLowerCase().includes(q) ||
      c.financial.toLowerCase().includes(q) ||
      c.spiritual.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8 bg-zinc-950/90 border border-amber-500/30 rounded-3xl p-6 md:p-10 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div className="space-y-1.5">
          <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30 inline-block font-bold">
            Modo Estudo Sacerdotal • Ciência das 7 Caídas
          </span>
          <h3 className="text-2xl md:text-3xl font-serif text-stone-100 font-bold">
            Manual de Leitura Oracular: 7 Caídas, Búzios, Moeda & Tridente
          </h3>
          <p className="text-xs md:text-sm text-stone-400 font-serif">
            Estude o que cada uma das 7 Portas examina, como ler a polaridade de Ngunzo (+ / −), a Moeda (Cara/Coroa) e os 28 cruzamentos entre Búzios e Tridente.
          </p>
        </div>

        {onGoToRitual && (
          <button
            onClick={onGoToRitual}
            className="px-5 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:brightness-110 text-black font-bold rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shrink-0 shadow-lg"
          >
            <FlamingSevenStar size={16} showBorder={false} />
            <span>Ir para a Mesa de Jogo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Part 1: Selector of the 7 Caídas */}
      <div className="space-y-4">
        <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-2">
          <BookOpen className="w-4 h-4" />
          <span>1. Anatomia das 7 Caídas (Clique em uma Porta para estudar)</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {caidasDefinitions.map((caida) => {
            const isSelected = caida.id === selectedCaidaNumber;
            return (
              <button
                key={caida.id}
                onClick={() => setSelectedCaidaNumber(caida.id)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                  isSelected
                    ? "bg-amber-500/20 border-amber-500 text-amber-200 shadow-lg"
                    : "bg-black/70 border-zinc-800 hover:border-amber-500/40 text-stone-300"
                }`}
              >
                <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block">
                  {caida.id}ª Caída
                </span>
                <span className="text-xs font-serif font-bold block leading-snug line-clamp-2">
                  {caida.title.replace(`${caida.id}ª Caída: `, "")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Caída Detail Box */}
        <div className="bg-black/80 border border-zinc-800 rounded-2xl p-6 space-y-5">
          <div className="border-b border-zinc-800 pb-4">
            <span className="text-xs font-mono text-amber-400 uppercase font-bold">
              Porta {activeCaida.id} de 7
            </span>
            <h4 className="text-xl md:text-2xl font-serif font-bold text-stone-100 mt-0.5">
              {activeCaida.title}
            </h4>
            <p className="text-xs md:text-sm text-amber-200/90 font-serif italic mt-1">
              {activeCaida.theme}
            </p>
          </div>

          <p className="text-sm text-stone-200 font-serif leading-relaxed">
            {activeCaida.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-emerald-950/20 border border-emerald-800/40 rounded-xl p-4 space-y-1.5">
              <span className="text-xs font-mono uppercase text-emerald-400 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Foco Espiritual:
              </span>
              <p className="text-xs md:text-sm text-stone-200 font-serif leading-relaxed">
                {activeCaida.spiritualFocus}
              </p>
            </div>

            <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 space-y-1.5">
              <span className="text-xs font-mono uppercase text-rose-400 font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Foco Material / Prático:
              </span>
              <p className="text-xs md:text-sm text-stone-200 font-serif leading-relaxed">
                {activeCaida.materialFocus}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Interactive Crossings Simulator */}
      <div className="space-y-4 pt-4 border-t border-zinc-800">
        <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-2">
          <Compass className="w-4 h-4" />
          <span>2. Simulador de Cruzamento: Reino dos Búzios (Origem) × Reino do Tridente (Destino)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-stone-400 uppercase block">
              Reino Dominante dos Búzios (Origem):
            </label>
            <select
              value={studyK1}
              onChange={(e) => setStudyK1(e.target.value)}
              className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
            >
              {Object.values(oracleKingdoms).map((k) => (
                <option key={k.id} value={k.id}>
                  {k.number}. {k.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-stone-400 uppercase block">
              Reino Apontado pelo Tridente (Destino):
            </label>
            <select
              value={studyK2}
              onChange={(e) => setStudyK2(e.target.value)}
              className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
            >
              {Object.values(oracleKingdoms).map((k) => (
                <option key={k.id} value={k.id}>
                  {k.number}. {k.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {activeCombo && (
          <div className="bg-black/80 border border-amber-500/40 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
              <div>
                <span className="text-xs font-mono text-amber-400 uppercase block">
                  {activeCombo.formula}
                </span>
                <h4 className="text-xl font-serif font-bold text-amber-300">
                  {activeCombo.title}
                </h4>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300">
                {studyK1 === studyK2 ? "Matriz Pura (Mesmo Reino)" : "Cruzamento de Reinos"}
              </span>
            </div>

            <p className="text-sm text-stone-200 font-serif leading-relaxed">
              {activeCombo.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-serif">
              <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
                <strong className="text-rose-400 font-mono uppercase block mb-1">Amor & Desejo:</strong>
                <span className="text-stone-300">{activeCombo.love}</span>
              </div>
              <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
                <strong className="text-amber-400 font-mono uppercase block mb-1">Ouro & Finanças:</strong>
                <span className="text-stone-300">{activeCombo.financial}</span>
              </div>
              <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
                <strong className="text-purple-400 font-mono uppercase block mb-1">Espiritual & Demanda:</strong>
                <span className="text-stone-300">{activeCombo.spiritual}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Part 3: Searchable Catalog of All 28 Matrices */}
      <div className="space-y-4 pt-4 border-t border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs font-mono uppercase tracking-wider text-stone-300 font-bold flex items-center gap-2">
            <FlamingSevenStar size={16} showBorder={false} />
            <span>Catálogo Rápido das 28 Matrizes ({filteredCombos.length})</span>
          </span>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filtrar matriz por reino ou tema..."
              className="w-full bg-black border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[480px] overflow-y-auto pr-1">
          {filteredCombos.map((c) => (
            <div
              key={c.id}
              onClick={() => {
                setStudyK1(c.k1);
                setStudyK2(c.k2);
              }}
              className="bg-black/70 border border-zinc-800 hover:border-amber-500/40 rounded-xl p-4 space-y-2 cursor-pointer transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <strong className="text-sm font-serif text-amber-300">{c.title}</strong>
                <span className="text-[10px] font-mono text-stone-400">{c.formula}</span>
              </div>
              <p className="text-xs text-stone-300 font-serif line-clamp-2">{c.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
