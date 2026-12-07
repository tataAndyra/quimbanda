import React from 'react';

import { FlamingSevenStar } from './FlamingSevenStar';
import {
  CastResult,
  generateCrossedTableSynthesis,
} from '../data/oracle';

export interface TataCrossedTableSynthesisProps {
  completedCasts: CastResult[];
  customAncestralExu?: string;
  customAncestralPombagira?: string;
}

export const TataCrossedTableSynthesis: React.FC<TataCrossedTableSynthesisProps> = ({
  completedCasts,
  customAncestralExu,
  customAncestralPombagira,
}) => {
  if (!completedCasts || completedCasts.length < 7) return null;

  const synthesis = generateCrossedTableSynthesis(completedCasts, {
    exuAncestral: customAncestralExu,
    pombagiraAncestral: customAncestralPombagira,
  });
  if (!synthesis) return null;

  return (
    <div className="bg-zinc-950 border border-amber-500/40 rounded-3xl p-5 md:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Cruzamento Global dos 4 Eixos das 7 Caídas
          </span>
          <h3 className="text-lg md:text-xl font-serif font-bold text-amber-200 flex items-center gap-2">
            <FlamingSevenStar size={20} showBorder={false} className="shrink-0" />
            <span>{synthesis.overallVerdictTitle}</span>
          </h3>
        </div>
        <span className="text-xs font-mono uppercase px-3 py-1 rounded-xl bg-black text-amber-300 border border-amber-600/50 font-bold self-start md:self-auto">
          {synthesis.headVsDemandDiagnosis.badge}
        </span>
      </div>

      <p className="text-xs md:text-sm text-stone-200 leading-relaxed bg-black/60 p-3.5 rounded-xl border border-zinc-800">
        {synthesis.overallVerdictSummary}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-800 space-y-1">
          <strong className="text-amber-300 font-mono uppercase text-[11px] block">
            1. {synthesis.headVsDemandDiagnosis.title}
          </strong>
          <p className="text-stone-300 leading-relaxed">
            {synthesis.headVsDemandDiagnosis.analysis}
          </p>
        </div>

        <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-800 space-y-1">
          <strong className="text-emerald-400 font-mono uppercase text-[11px] block">
            2. {synthesis.loveAndGoldDiagnosis.title}
          </strong>
          <p className="text-stone-300 leading-relaxed">
            {synthesis.loveAndGoldDiagnosis.analysis}
          </p>
        </div>

        <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-800 space-y-1">
          <strong className="text-rose-400 font-mono uppercase text-[11px] block">
            3. {synthesis.bodyAndHealthDiagnosis.title}
          </strong>
          <p className="text-stone-300 leading-relaxed">
            {synthesis.bodyAndHealthDiagnosis.analysis}
          </p>
        </div>

        <div className="bg-black/80 p-3.5 rounded-xl border border-zinc-800 space-y-1">
          <strong className="text-purple-300 font-mono uppercase text-[11px] block">
            4. {synthesis.ancestralCrownEcho.title}
          </strong>
          <p className="text-stone-300 leading-relaxed">
            {synthesis.ancestralCrownEcho.analysis}
          </p>
        </div>
      </div>

      <div className="bg-black/90 p-4 rounded-2xl border border-amber-500/30 space-y-2.5">
        <strong className="text-amber-400 font-mono uppercase text-[11px] block">
          Ordem Sacerdotal de Execução dos Trabalhos:
        </strong>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {synthesis.priorityOrder.map((p) => (
            <div
              key={p.step}
              className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 space-y-1"
            >
              <span className="text-amber-300 font-mono text-[11px] font-bold block">{p.title}</span>
              <p className="text-stone-300 text-xs leading-relaxed">{p.instruction}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
