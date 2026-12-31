import React from 'react';

import { FlamingSevenStar } from './FlamingSevenStar';
import { ParagrafosLeitura } from './OracleCaidaBlocks';
import {
  CastResult,
  generateCrossedTableSynthesis,
} from '../data/oracle';

export interface TataCrossedTableSynthesisProps {
  completedCasts: CastResult[];
  customAncestralExu?: string;
  customAncestralPombagira?: string;
  /** Nomes já resolvidos pela fonte única da raiz (dois jogos). */
  resolvedFromRootGames?: boolean;
  exuFreeEdit?: boolean;
  pombagiraFreeEdit?: boolean;
  /** true só na escolha manual do Tata: nome vale como confirmado por ele. */
  exuConfirmedByTata?: boolean;
  pombagiraConfirmedByTata?: boolean;
  /** Cruzamento efetivo de cada jogo da raiz (origem × direção). */
  exuCrossingLabel?: string;
  pombagiraCrossingLabel?: string;
  fromExtraCaidas?: boolean;
}

export const TataCrossedTableSynthesis: React.FC<TataCrossedTableSynthesisProps> = ({
  completedCasts,
  customAncestralExu,
  customAncestralPombagira,
  resolvedFromRootGames,
  exuFreeEdit,
  pombagiraFreeEdit,
  exuConfirmedByTata,
  pombagiraConfirmedByTata,
  exuCrossingLabel,
  pombagiraCrossingLabel,
  fromExtraCaidas,
}) => {
  if (!completedCasts || completedCasts.length < 7) return null;

  const synthesis = generateCrossedTableSynthesis(completedCasts, {
    exuAncestral: customAncestralExu,
    pombagiraAncestral: customAncestralPombagira,
    resolvedFromRootGames,
    exuFreeEdit,
    pombagiraFreeEdit,
    exuConfirmedByTata,
    pombagiraConfirmedByTata,
    exuCrossingLabel,
    pombagiraCrossingLabel,
    fromExtraCaidas,
  });
  if (!synthesis) return null;

  return (
    <div className="bg-zinc-950 border border-amber-500/40 rounded-3xl p-6 md:p-9 space-y-7 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b-2 border-amber-800/60 pb-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-amber-400 font-bold block mb-1.5">
            Cruzamento Global dos 4 Eixos das 7 Caídas
          </span>
          <h3 className="text-2xl md:text-3xl font-serif font-bold leading-tight text-amber-200 flex items-center gap-2">
            <FlamingSevenStar size={20} showBorder={false} className="shrink-0" />
            <span>{synthesis.overallVerdictTitle}</span>
          </h3>
        </div>
        <span className="text-xs font-mono uppercase px-3 py-1 rounded-xl bg-black text-amber-300 border border-amber-600/50 font-bold self-start md:self-auto">
          {synthesis.headVsDemandDiagnosis.badge}
        </span>
      </div>

      <div className="bg-black/60 p-5 rounded-2xl border border-amber-500/30 space-y-2.5">
        <strong className="text-amber-300 font-extrabold uppercase tracking-[0.14em] text-[13px] md:text-sm block">
          Veredito Geral da Mesa
        </strong>
        <ParagrafosLeitura texto={synthesis.overallVerdictSummary} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-black/80 p-5 rounded-2xl border border-zinc-800 space-y-2.5">
          <strong className="text-amber-300 font-extrabold uppercase tracking-[0.12em] text-[13px] leading-relaxed block">
            1. {synthesis.headVsDemandDiagnosis.title}
          </strong>
          <ParagrafosLeitura
            texto={synthesis.headVsDemandDiagnosis.analysis}
            className="text-sm md:text-[15px] leading-[1.75] text-stone-100"
          />
        </div>

        <div className="bg-black/80 p-5 rounded-2xl border border-zinc-800 space-y-2.5">
          <strong className="text-emerald-300 font-extrabold uppercase tracking-[0.12em] text-[13px] leading-relaxed block">
            2. {synthesis.loveAndGoldDiagnosis.title}
          </strong>
          <ParagrafosLeitura
            texto={synthesis.loveAndGoldDiagnosis.analysis}
            className="text-sm md:text-[15px] leading-[1.75] text-stone-100"
          />
        </div>

        <div className="bg-black/80 p-5 rounded-2xl border border-zinc-800 space-y-2.5">
          <strong className="text-rose-300 font-extrabold uppercase tracking-[0.12em] text-[13px] leading-relaxed block">
            3. {synthesis.bodyAndHealthDiagnosis.title}
          </strong>
          <ParagrafosLeitura
            texto={synthesis.bodyAndHealthDiagnosis.analysis}
            className="text-sm md:text-[15px] leading-[1.75] text-stone-100"
          />
        </div>

        <div className="bg-black/80 p-5 rounded-2xl border border-zinc-800 space-y-2.5">
          <strong className="text-purple-300 font-extrabold uppercase tracking-[0.12em] text-[13px] leading-relaxed block">
            4. {synthesis.ancestralCrownEcho.title}
          </strong>
          <ParagrafosLeitura
            texto={synthesis.ancestralCrownEcho.analysis}
            className="text-sm md:text-[15px] leading-[1.75] text-stone-100"
          />
        </div>
      </div>

      <div className="bg-black/90 p-5 md:p-6 rounded-2xl border border-amber-500/40 space-y-4">
        <strong className="text-amber-300 font-extrabold uppercase tracking-[0.14em] text-[13px] md:text-sm block">
          Ordem Sacerdotal de Execução dos Trabalhos
        </strong>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {synthesis.priorityOrder.map((p) => (
            <div
              key={p.step}
              className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2"
            >
              <span className="text-amber-300 text-sm font-bold block">{p.title}</span>
              <ParagrafosLeitura
                texto={p.instruction}
                className="text-sm leading-[1.7] text-stone-100"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
