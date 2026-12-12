import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Ember {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  gold: boolean;
}

interface Ripple {
  r: number;
  alpha: number;
}

export function CodeGeassEffect() {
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
    let inView = false;
    let rafId = 0;
    let rippleCooldown = 0.6;
    let cachedBg: CanvasGradient | null = null;
    let lastTime = performance.now();

    const embers: Ember[] = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: 14 + Math.random() * 26,
      vx: (Math.random() - 0.5) * 12,
      size: 1 + Math.random() * 2.1,
      alpha: 0.35 + Math.random() * 0.6,
      gold: i % 4 === 0,
    }));

    const ripples: Ripple[] = [];

    function resize() {
      if (!canvas || !container || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = container.clientWidth || 300;
      height = container.clientHeight || 400;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width * 0.5;
      const cy = height * 0.47;
      const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(width, height) * 0.78);
      bg.addColorStop(0, '#2a0619');
      bg.addColorStop(0.45, '#12030e');
      bg.addColorStop(1, '#05020a');
      cachedBg = bg;
    }

    resize();
    window.addEventListener('resize', resize);

    function drawGeassSigil(cx: number, cy: number, s: number, pulse: number, boost: number) {
      if (!ctx) return;
      ctx.save();
      ctx.translate(cx, cy);
      const scale = s * (1 + Math.sin(pulse * 2.4) * 0.04 * boost);
      ctx.scale(scale, scale);

      const drawWing = (sign: number) => {
        if (!ctx) return;
        ctx.beginPath();
        ctx.moveTo(0, 0.32);
        ctx.bezierCurveTo(sign * 0.14, 0.12, sign * 0.42, -0.05, sign * 0.62, -0.48);
        ctx.bezierCurveTo(sign * 0.48, -0.45, sign * 0.3, -0.32, sign * 0.18, -0.08);
        ctx.bezierCurveTo(sign * 0.28, -0.32, sign * 0.36, -0.58, sign * 0.34, -0.78);
        ctx.bezierCurveTo(sign * 0.22, -0.62, sign * 0.12, -0.38, sign * 0.05, -0.14);
        ctx.lineTo(0, -0.55);
        ctx.closePath();
      };

      // Fast translucent halo stroke instead of expensive Gaussian shadowBlur
      ctx.strokeStyle = 'rgba(255, 30, 86, 0.32)';
      ctx.lineWidth = 0.085;
      ctx.lineJoin = 'round';
      drawWing(1);
      ctx.stroke();
      drawWing(-1);
      ctx.stroke();

      ctx.fillStyle = '#ff1e56';
      drawWing(1);
      ctx.fill();
      drawWing(-1);
      ctx.fill();

      // Razor inner highlight
      ctx.strokeStyle = '#ffe4e9';
      ctx.lineWidth = 0.032;
      drawWing(1);
      ctx.stroke();
      drawWing(-1);
      ctx.stroke();

      // Center Geass crest crown diamond
      ctx.beginPath();
      ctx.moveTo(0, -0.74);
      ctx.lineTo(0.08, -0.54);
      ctx.lineTo(0, -0.36);
      ctx.lineTo(-0.08, -0.54);
      ctx.closePath();
      ctx.fillStyle = '#ffe4e9';
      ctx.fill();

      ctx.restore();
    }

    function renderFrame(dt: number, nowSec: number, animate: boolean) {
      if (!ctx) return;
      const cx = width * 0.5;
      const cy = height * 0.47;
      const baseR = Math.min(width, height) * 0.24;
      const boost = hoveredRef.current ? 1.65 : 1.0;

      ctx.fillStyle = cachedBg ?? '#05020a';
      ctx.fillRect(0, 0, width, height);

      // Rising crimson & gold embers
      for (const e of embers) {
        if (animate) {
          e.y -= e.vy * boost * dt;
          e.x += e.vx * dt;
          if (e.y < -6) {
            e.y = height + 6;
            e.x = Math.random() * width;
          }
        }
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fillStyle = e.gold
          ? `rgba(251, 191, 36, ${e.alpha * 0.7})`
          : `rgba(255, 30, 86, ${e.alpha})`;
        ctx.fill();
      }

      // Concentric Geass command wave ripples
      if (animate) {
        rippleCooldown -= dt * boost;
        if (rippleCooldown <= 0) {
          ripples.push({ r: baseR * 0.65, alpha: 0.65 });
          rippleCooldown = 1.25;
        }
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          if (!rp) continue;
          rp.r += 58 * boost * dt;
          rp.alpha -= 0.36 * boost * dt;
          if (rp.alpha <= 0) {
            ripples.splice(i, 1);
          }
        }
      }

      for (const rp of ripples) {
        ctx.beginPath();
        ctx.arc(cx, cy, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 30, 86, ${Math.max(0, rp.alpha)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Counter-rotating Knightmare HUD reticle rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(nowSec * 0.42 * boost);
      ctx.strokeStyle = 'rgba(255, 30, 86, 0.45)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(0, 0, baseR * 1.15, i * (Math.PI / 2) + 0.15, (i + 1) * (Math.PI / 2) - 0.15);
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-nowSec * 0.55 * boost);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.38)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.arc(0, 0, baseR * 0.92, i * (Math.PI / 3) + 0.12, (i + 1) * (Math.PI / 3) - 0.12);
        ctx.stroke();
      }
      ctx.restore();

      drawGeassSigil(cx, cy + baseR * 0.1, baseR * 0.85, nowSec, boost);
    }

    if (shouldReduceMotion) {
      renderFrame(0, 0, false);
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    function loop(now: number) {
      if (!inView || document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      renderFrame(dt, now * 0.001, true);
      rafId = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (rafId || !inView || document.hidden) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(loop);
    }

    function stopLoop() {
      if (!rafId) return;
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    renderFrame(0, 0, false);

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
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
      aria-label="Code Geass animated Geass Sigil and Knightmare HUD visual"
      className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#05020a]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3.5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="rounded border border-rose-500/40 bg-[#05020a]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-rose-300">
            {hovered ? 'ZERO // COMMAND ACTIVE' : 'GEASS // ABSOLUTE OBEDIENCE'}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]" />
        </div>

        <div className="flex items-end justify-between">
          <span className="font-mono text-[10px] tracking-widest text-white/45">
            コードギアス
          </span>
          <span className="font-mono text-[9px] uppercase tracking-wider text-amber-300/85">
            EYE OF THE KING
          </span>
        </div>
      </div>
    </div>
  );
}
