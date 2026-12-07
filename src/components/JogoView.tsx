import React, { useState } from "react";
import { QuimbandaBoardGame } from "./QuimbandaBoardGame";
import { CastResult, isCoinSpiritual, getKingdomShortName } from "../data/oracle";

const REINO_IMGS = [
  "/reino_encruzilhada.jpg",
  "/reino_cruzeiro.jpg",
  "/reino_matas.jpg",
  "/reino_cemiterio.jpg",
  "/reino_almas.jpg",
  "/reino_lira.jpg",
  "/reino_aguas.jpg",
];
const ROMANOS = ["I", "II", "III", "IV", "V", "VI", "VII"];

export const JogoView: React.FC = () => {
  const [cast, setCast] = useState<CastResult | null>(null);
  const pos = cast ? cast.maioral === "positive" : null;
  const moeda = cast ? (isCoinSpiritual(cast.coin) ? "Cara" : "Coroa") : "—";
  const dirIdx = cast ? Math.max(0, Math.min(6, (cast.tridentDirection || 1) - 1)) : 5;
  const dirName = cast ? getKingdomShortName(cast.tridentDirection) : "Lira";

  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">Tabuleiro da casa</p>
        <h2 className="mt-3 font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>
          Jogo do Oráculo
        </h2>
        <div className="mx-auto my-5 h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
        <p className="mx-auto max-w-xl text-base italic text-stone-300">Lança no tabuleiro: o sinal, a moeda e a direção do tridente.</p>
      </div>

      <div className="grid overflow-hidden rounded-2xl border border-red-500/40 bg-black/70 shadow-2xl lg:grid-cols-2">
        <img src="/quimbanda_buzios_trident.jpg" alt="Búzios e tridente no tabuleiro" className="h-72 w-full object-cover brightness-90 sepia-[.25] lg:h-full" />
        <div className="grid content-center gap-5 p-8">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-red-500/50 bg-red-950/40 px-2 py-4 text-center">
              <span className="block font-serif text-[10px] uppercase tracking-[.24em] text-red-400">Maioral</span>
              <b className="mt-2 block font-serif text-2xl text-white">{pos === null ? "—" : pos ? "+" : "−"}</b>
            </div>
            <div className="rounded-lg border border-red-500/50 bg-red-950/40 px-2 py-4 text-center">
              <span className="block font-serif text-[10px] uppercase tracking-[.24em] text-red-400">Moeda</span>
              <b className="mt-2 block font-serif text-2xl text-white">{moeda}</b>
            </div>
            <div className="rounded-lg border border-red-500/50 bg-red-950/40 px-2 py-4 text-center">
              <span className="block font-serif text-[10px] uppercase tracking-[.24em] text-red-400">Tridente aponta</span>
              <b className="mt-2 block font-serif text-2xl text-white">{dirName}</b>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {REINO_IMGS.map((img, i) => (
              <div
                key={i}
                className={`relative grid h-16 w-16 place-items-center overflow-hidden rounded-full border font-serif text-sm font-black text-white shadow-xl ${i === dirIdx && cast ? "border-red-400 shadow-[0_0_22px_rgba(255,60,0,.5)]" : "border-red-500/40"}`}
                style={{ textShadow: "0 2px 8px #000" }}
              >
                <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover brightness-[.65] sepia-[.3]" />
                <span className="relative">{ROMANOS[i]}</span>
              </div>
            ))}
          </div>

          <p className="min-h-[56px] text-center text-lg italic leading-relaxed text-stone-100">
            {cast
              ? `Saiu ${pos ? "+" : "−"} · moeda ${moeda} · tridente para ${dirName}. ${pos ? "O caminho se abre nesta direção." : "A trava pede corte e limpeza antes de seguir."}`
              : "Lança no tabuleiro abaixo para jogar."}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-red-900/60 bg-black/70 p-4 shadow-2xl">
        <QuimbandaBoardGame
          currentCast={cast || undefined}
          onCastComplete={setCast}
          onUpdateCast={setCast}
          isInteractiveMode={true}
          allowManualDirectClick={true}
          stepNumber={1}
          hasSubscription={true}
        />
      </div>
    </div>
  );
};
