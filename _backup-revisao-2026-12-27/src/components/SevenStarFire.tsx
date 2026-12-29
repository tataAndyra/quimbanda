import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  seed: number;
};

function makeSprite(mid: string, outer: string) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "#fff6d8");
  g.addColorStop(0.35, mid);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return c;
}

export function SevenStarFire({ size = 262 }: { size?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    const sprites = [
      makeSprite("#ffb347", "rgba(255,90,10,0)"),
      makeSprite("#ff7a1a", "rgba(193,18,7,0)"),
      makeSprite("#ff5a14", "rgba(122,10,2,0)"),
    ];

    const cx = size / 2;
    const cy = size / 2;
    const R = size * 0.43;
    const verts = Array.from({ length: 7 }, (_, i) => {
      const a = ((-90 + (i * 360) / 7) * Math.PI) / 180;
      return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
    });
    const segs = verts.map((v, i) => [v, verts[(i + 3) % 7]] as const);

    const particles: Particle[] = [];
    const embers: Particle[] = Array.from({ length: 42 }, () => ({
      x: Math.random() * size,
      y: size * 0.35 + Math.random() * size * 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.25 + Math.random() * 0.55),
      life: 1,
      maxLife: 1,
      size: 1 + Math.random() * 1.8,
      seed: Math.random() * 1000,
    }));

    const spawnOnStar = (): Particle => {
      const [a, b] = segs[Math.floor(Math.random() * segs.length)];
      const t = Math.random();
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(0.3 + Math.random() * 0.65),
        life: 0,
        maxLife: 30 + Math.random() * 38,
        size: 5 + Math.random() * 6,
        seed: Math.random() * 1000,
      };
    };

    let raf = 0;
    let frame = 0;
    const tick = () => {
      frame++;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      // brasas no ar
      ctx.globalCompositeOperation = "lighter";
      for (const e of embers) {
        e.x += e.vx + Math.sin((frame + e.seed) * 0.02) * 0.25;
        e.y += e.vy;
        if (e.y < size * 0.08 || e.x < -6 || e.x > size + 6) {
          e.x = Math.random() * size;
          e.y = size * 0.75 + Math.random() * size * 0.2;
        }
        const tw = 0.45 + 0.55 * Math.abs(Math.sin((frame + e.seed) * 0.05));
        ctx.globalAlpha = tw * 0.85;
        const s = e.size * 3;
        ctx.drawImage(sprites[1], e.x - s / 2, e.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;

      // chamas nascendo no traco da estrela
      for (let i = 0; i < 4 && particles.length < 210; i++) particles.push(spawnOnStar());
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.vy -= 0.006;
        p.vx += Math.sin((frame + p.seed) * 0.09) * 0.022;
        p.x += p.vx;
        p.y += p.vy;
        const ratio = 1 - p.life / p.maxLife;
        const sprite = ratio > 0.6 ? sprites[0] : ratio > 0.35 ? sprites[1] : sprites[2];
        const s = p.size * (0.5 + 0.85 * ratio) * 1.6;
        const w = s * 0.72;
        const h = s * 1.3;
        ctx.globalAlpha = Math.min(0.58, ratio * 0.95);
        ctx.drawImage(sprite, p.x - w / 2, p.y - h * 0.62, w, h);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [size]);

  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return (
      <img
        src="/flaming_seven_star.jpg"
        alt="Estrela Flamejante de Sete Pontas"
        className="sf-photo relative shrink-0 object-contain"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <img
        src="/flaming_seven_star.jpg"
        alt="Estrela Flamejante de Sete Pontas"
        className="sf-photo absolute inset-0 h-full w-full object-contain"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          width: size,
          height: size,
          filter: "drop-shadow(0 0 10px rgba(255,90,0,.18)) drop-shadow(0 0 30px rgba(193,18,7,.12))",
        }}
      />
    </div>
  );
}
