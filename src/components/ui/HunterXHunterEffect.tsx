import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface NenSpark {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  alpha: number;
  emerald: boolean;
}

export function HunterXHunterEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 300;
    let height = container.clientHeight || 400;
    let inView = true;
    let rafId = 0;

    const sparks: NenSpark[] = Array.from({ length: 64 }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      radius: 28 + Math.random() * 135,
      speed: (0.45 + Math.random() * 0.9) * (i % 2 === 0 ? 1 : -1),
      size: 1 + Math.random() * 2,
      alpha: 0.4 + Math.random() * 0.6,
      emerald: i % 5 === 0,
    }));

    function resize() {
      if (!canvas || !container || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth || 300;
      height = container.clientHeight || 400;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    function drawLightningBolt(
      cx: number,
      cy: number,
      angle: number,
      maxDist: number,
      intensity: number,
    ) {
      if (!ctx) return;
      ctx.beginPath();
      let x = cx;
      let y = cy;
      ctx.moveTo(x, y);
      const steps = 6;
      for (let s = 1; s <= steps; s++) {
        const dist = (s / steps) * maxDist;
        const jitter = (Math.random() - 0.5) * 0.42;
        x = cx + Math.cos(angle + jitter) * dist;
        y = cy + Math.sin(angle + jitter) * dist;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(56, 189, 248, ${0.85 * intensity})`;
      ctx.lineWidth = 2.4;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 14;
      ctx.stroke();

      ctx.strokeStyle = `rgba(224, 242, 254, ${0.95 * intensity})`;
      ctx.lineWidth = 0.9;
      ctx.shadowBlur = 0;
      ctx.stroke();
    }

    function renderFrame(dt: number, nowSec: number, animate: boolean) {
      if (!ctx) return;
      const cx = width * 0.5;
      const cy = height * 0.45;
      const coreR = Math.min(width, height) * 0.16;
      const boost = hoveredRef.current ? 1.8 : 1.0;

      // Storm-navy Nen atmosphere
      const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(width, height) * 0.78);
      bg.addColorStop(0, '#0a2542');
      bg.addColorStop(0.45, '#051124');
      bg.addColorStop(1, '#030814');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Pulsing Nen Aura layers
      const auraPulse = 1 + Math.sin(nowSec * 3.4) * 0.08 * boost;
      const aura = ctx.createRadialGradient(
        cx,
        cy,
        coreR * 0.4,
        cx,
        cy,
        coreR * 2.5 * auraPulse,
      );
      aura.addColorStop(0, 'rgba(224, 242, 254, 0.42)');
      aura.addColorStop(0.35, 'rgba(56, 189, 248, 0.34)');
      aura.addColorStop(0.7, 'rgba(52, 211, 153, 0.12)');
      aura.addColorStop(1, 'rgba(3, 8, 20, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 2.5 * auraPulse, 0, Math.PI * 2);
      ctx.fill();

      // Swirling Nen sparks
      for (const sp of sparks) {
        if (animate) {
          sp.angle += sp.speed * boost * dt;
        }
        const sx = cx + Math.cos(sp.angle) * sp.radius;
        const sy = cy + Math.sin(sp.angle) * (sp.radius * 0.92);
        ctx.beginPath();
        ctx.arc(sx, sy, sp.size, 0, Math.PI * 2);
        ctx.fillStyle = sp.emerald
          ? `rgba(52, 211, 153, ${sp.alpha})`
          : `rgba(125, 211, 252, ${sp.alpha})`;
        ctx.fill();
      }

      // Godspeed (Kanmuru) lightning arcs
      const boltCount = hoveredRef.current ? 5 : 3;
      const boltInterval = Math.floor(nowSec * (hoveredRef.current ? 14 : 8));
      for (let b = 0; b < boltCount; b++) {
        const angle = ((b * 2.1 + boltInterval * 1.37) % (Math.PI * 2));
        const reach = coreR * (1.7 + ((b + boltInterval) % 3) * 0.35);
        drawLightningBolt(cx, cy, angle, reach, hoveredRef.current ? 1.0 : 0.72);
      }

      // Hunter Association X-Emblem core
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.sin(nowSec * 0.9) * 0.08);
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, Math.PI * 2);
      ctx.stroke();

      const arm = coreR * 0.62;
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 3.2;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(-arm, -arm);
      ctx.lineTo(arm, arm);
      ctx.moveTo(arm, -arm);
      ctx.lineTo(-arm, arm);
      ctx.stroke();
      ctx.restore();
    }

    if (shouldReduceMotion) {
      renderFrame(0, 0, false);
      return () => {
        observer.disconnect();
        window.removeEventListener('resize', resize);
      };
    }

    let lastTime = performance.now();
    function loop(now: number) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!document.hidden && inView) {
        renderFrame(dt, now * 0.001, true);
      }
      rafId = window.requestAnimationFrame(loop);
    }

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        hoveredRef.current = true;
        setHovered(true);
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
        setHovered(false);
      }}
      role="img"
      aria-label="Hunter x Hunter animated Godspeed lightning and Nen Aura visual"
      className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#030814]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3.5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="rounded border border-accent/35 bg-[#030814]/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent backdrop-blur-sm">
            {hovered ? 'HATSU // OVERDRIVE' : 'NEN // GODSPEED'}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald shadow-[0_0_8px_#34d399]" />
        </div>

        <div className="flex items-end justify-between">
          <span className="font-mono text-[10px] tracking-widest text-white/45">
            ハンター×ハンター
          </span>
          <span className="font-mono text-[9px] uppercase tracking-wider text-emerald/85">
            NEN AURA
          </span>
        </div>
      </div>
    </div>
  );
}
