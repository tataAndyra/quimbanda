import React, { useEffect, useRef, useState } from "react";
import { calculateLunarState, calculatePlanetaryHours } from "../data/lunar_astro";

const PHASES = [
  { name: "Lua Nova", illum: "0%", tip: "Tempo de plantar a intenção e guardar a semente no escuro.", side: "left", w: 100 },
  { name: "Lua Crescente", illum: "24%", tip: "A semente rompe a terra: começa o que foi plantado na nova.", side: "left", w: 76 },
  { name: "Quarto Crescente", illum: "50%", tip: "Hora de lutar pelo caminho: metade da luz, o dobro da firmeza.", side: "left", w: 50 },
  { name: "Gibosa Crescente", illum: "76%", tip: "Ajusta a rota e fortalece o que já nasceu — quase lá.", side: "left", w: 24 },
  { name: "Lua Cheia", illum: "100%", tip: "Plenitude: mostra a tua força, celebra e firma o que cresceu.", side: "left", w: 0 },
  { name: "Gibosa Minguante", illum: "76%", tip: "Colhe o aprendido e devolve o excesso à terra.", side: "right", w: 24 },
  { name: "Quarto Minguante", illum: "50%", tip: "Tempo de corte: limpa, desfaz o nó e solta o peso.", side: "right", w: 50 },
  { name: "Lua Minguante", illum: "24%", tip: "Descanso da terra: recolhe, silencia e prepara a próxima lua.", side: "right", w: 76 },
] as const;

export const Moon3D: React.FC = () => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [manual, setManual] = useState<number | null>(null);
  const [tilt, setTilt] = useState("perspective(720px) rotateY(0deg) rotateX(0deg)");
  const stageRef = useRef<HTMLDivElement>(null);

  // Relógio da lua: atualiza sozinho (a cada 30s confere a data)
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const calc = calculateLunarState(now);
  const planetario = calculatePlanetaryHours(now);
  const aoVivo = manual === null;
  const phase = aoVivo ? calc.eightPhaseIndex : manual;
  const p = PHASES[phase];
  const illumTxt = aoVivo ? `${calc.illuminationPercent}%` : p.illum;
  const sombraLargura = aoVivo ? Math.round((1 - calc.illuminationPercent / 100) * 100) : p.w;
  const sombraLado = aoVivo ? (calc.isWaxing ? "left" : "right") : p.side;

  const onMove = (e: React.MouseEvent) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt(`perspective(720px) rotateY(${(nx * 16).toFixed(1)}deg) rotateX(${(ny * -12).toFixed(1)}deg)`);
  };

  const shadowStyle: React.CSSProperties =
    sombraLado === "left"
      ? {
          left: 0,
          right: "auto",
          width: `${sombraLargura}%`,
          background: sombraLargura >= 99 ? "#030303" : "linear-gradient(90deg,#030303 78%,transparent)",
        }
      : {
          right: 0,
          left: "auto",
          width: `${sombraLargura}%`,
          background: "linear-gradient(270deg,#030303 78%,transparent)",
        };

  return (
    <section className="mb-8 grid overflow-hidden rounded-2xl border border-red-900/60 bg-black/70 shadow-2xl md:grid-cols-[minmax(300px,430px)_1fr]">
      <div
        ref={stageRef}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt("perspective(720px) rotateY(0deg) rotateX(0deg)")}
        className="relative grid min-h-[360px] place-items-center overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(255,255,255,.07), transparent 65%), linear-gradient(180deg,#070505,#0a0202)",
        }}
      >
        <div
          className="absolute h-[340px] w-[340px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,255,255,.20), rgba(255,90,20,.08) 45%, transparent 70%)",
            filter: "blur(6px)",
          }}
        />
        <div style={{ transform: tilt, transition: "transform .35s ease-out" }} className="relative z-[2]">
          <div
            className="relative h-[236px] w-[236px] overflow-hidden rounded-full"
            style={{
              backgroundImage: "url(/lua-real.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow:
                "inset -20px -14px 42px rgba(0,0,0,.5), inset 8px 10px 26px rgba(255,255,255,.20), 0 0 60px rgba(255,255,255,.16), 0 0 130px rgba(255,70,10,.16)",
            }}
          >
            <div
              className="absolute top-0 bottom-0 z-[3] rounded-full"
              style={{
                ...shadowStyle,
                filter: "blur(3px)",
                opacity: 0.96,
                transition: "width .9s cubic-bezier(.4,0,.2,1), left .9s cubic-bezier(.4,0,.2,1), right .9s cubic-bezier(.4,0,.2,1), background .3s",
              }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center px-8 py-8">
        <p className="text-[11px] font-semibold uppercase tracking-[.4em] text-red-400">Observatório da casa</p>
        <h3 className="mt-3 font-serif text-2xl font-bold tracking-wide text-white">Magia Lunar &amp; Horas Planetárias</h3>
        <p className="mt-3 text-lg italic leading-relaxed text-stone-200">
          {p.name} — iluminação {illumTxt}. {p.tip}
        </p>
        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-stone-400">
          {aoVivo ? `Lua de hoje · idade ${calc.synodicAgeDays} dias · atualiza sozinha` : "Fase escolhida por você"}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {PHASES.map((ph, i) => (
            <button
              key={ph.name}
              onClick={() => setManual(i)}
              className={`rounded-full border px-4 py-2 text-sm italic transition ${
                i === phase
                  ? "border-red-400 bg-gradient-to-b from-red-700 to-red-900 text-white shadow-[0_0_18px_rgba(255,70,8,.4)]"
                  : "border-white/35 bg-black/60 text-stone-200 hover:border-red-400 hover:text-white"
              }`}
            >
              {ph.name.replace("Lua ", "")}
            </button>
          ))}
          {manual !== null && (
            <button
              onClick={() => setManual(null)}
              className="rounded-full border border-amber-400/70 bg-black/70 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-amber-200 transition hover:bg-amber-950/60"
            >
              Ver a lua de hoje
            </button>
          )}
        </div>
        <div className="mt-5 flex flex-wrap gap-2 text-sm text-red-100">
          <span className="rounded-full border border-red-500/60 bg-red-950/60 px-4 py-2">
            <b className="font-serif text-white">Hora Planetária vig. agora:</b> {planetario.currentSlot.meaning.symbol}{" "}
            {planetario.currentSlot.planet} · {planetario.currentSlot.startHourFormatted}–{planetario.currentSlot.endHourFormatted}
          </span>
          <span className="rounded-full border border-red-500/60 bg-red-950/60 px-4 py-2">
            <b className="font-serif text-white">Regente do dia:</b> {planetario.dayRuler}
          </span>
        </div>
      </div>
    </section>
  );
};
