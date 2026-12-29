import React, { useEffect, useRef } from "react";

export const EmbersCanvas: React.FC<{ className?: string }> = ({ className }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    type P = { x: number; y: number; r: number; s: number; ph: number; a: number };
    const parts: P[] = [];
    const spawn = (anyY = false): P => ({
      x: Math.random() * W,
      y: anyY ? Math.random() * H : H + 10,
      r: 0.8 + Math.random() * 2.8,
      s: 0.4 + Math.random() * 1.2,
      ph: Math.random() * 6.28,
      a: 0.35 + Math.random() * 0.6,
    });
    const fit = () => {
      const parent = cv.parentElement;
      if (parent) {
        W = cv.width = parent.clientWidth;
        H = cv.height = parent.clientHeight;
      }
    };
    fit();
    for (let i = 0; i < 80; i++) parts.push(spawn(true));

    let raf = 0;
    const tick = () => {
      if (W > 0) {
        ctx.clearRect(0, 0, W, H);
        for (const p of parts) {
          p.y -= p.s;
          p.ph += 0.02;
          p.x += Math.sin(p.ph) * 0.55;
          if (p.y < -12) Object.assign(p, spawn());
          const fl = 0.7 + Math.sin(p.ph * 3.2) * 0.3;
          ctx.beginPath();
          ctx.fillStyle = `hsla(${14 + Math.random() * 22},100%,${56 + Math.random() * 12}%,${(p.a * fl).toFixed(3)})`;
          ctx.shadowColor = "rgba(255,90,10,.9)";
          ctx.shadowBlur = 9;
          ctx.arc(p.x, p.y, p.r, 0, 6.28);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("resize", fit);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
};
