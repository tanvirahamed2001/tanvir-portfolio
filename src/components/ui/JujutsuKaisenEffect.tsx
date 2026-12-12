import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Particle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  color: string;
  alpha: number;
}

interface Streak {
  angle: number;
  dist: number;
  len: number;
  speed: number;
  alpha: number;
}

const COLORS = ['#38bdf8', '#818cf8', '#c084fc', '#eef2f7'] as const;

export function JujutsuKaisenEffect() {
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
    let flashTimer = 0;
    let flashCooldown = 2.4;
    let cachedBg: CanvasGradient | null = null;
    let cachedHalo: CanvasGradient | null = null;
    let lastTime = performance.now();

    const particles: Particle[] = Array.from({ length: 65 }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      radius: 38 + Math.random() * 140,
      speed: (0.28 + Math.random() * 0.55) * (i % 2 === 0 ? 1 : -1),
      size: 1 + Math.random() * 2.1,
      color: COLORS[i % COLORS.length] ?? '#38bdf8',
      alpha: 0.35 + Math.random() * 0.65,
    }));

    const streaks: Streak[] = Array.from({ length: 30 }, () => ({
      angle: Math.random() * Math.PI * 2,
      dist: 42 + Math.random() * 160,
      len: 14 + Math.random() * 34,
      speed: 0.35 + Math.random() * 0.85,
      alpha: 0.15 + Math.random() * 0.45,
    }));

    function resize() {
      if (!canvas || !container || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = container.clientWidth || 300;
      height = container.clientHeight || 400;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width * 0.5;
      const cy = height * 0.44;
      const ringRadius = Math.min(width, height) * 0.19;

      const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(width, height) * 0.78);
      bg.addColorStop(0, '#101b3a');
      bg.addColorStop(0.45, '#070b1a');
      bg.addColorStop(1, '#03050c');
      cachedBg = bg;

      const halo = ctx.createRadialGradient(
        cx,
        cy,
        ringRadius * 0.82,
        cx,
        cy,
        ringRadius * 1.9,
      );
      halo.addColorStop(0, 'rgba(56, 189, 248, 0.55)');
      halo.addColorStop(0.45, 'rgba(129, 140, 248, 0.28)');
      halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
      cachedHalo = halo;
    }

    resize();
    window.addEventListener('resize', resize);

    function drawBlackFlash(cx: number, cy: number, radius: number, intensity: number) {
      if (!ctx) return;
      for (let b = 0; b < 3; b++) {
        const baseAngle = b * ((Math.PI * 2) / 3) + Math.sin(flashTimer * 18 + b) * 0.4;
        ctx.beginPath();
        let x = cx + Math.cos(baseAngle) * radius;
        let y = cy + Math.sin(baseAngle) * radius;
        ctx.moveTo(x, y);
        for (let seg = 1; seg <= 6; seg++) {
          const r = radius + seg * 19;
          const jitter = (Math.random() - 0.5) * 0.36;
          x = cx + Math.cos(baseAngle + jitter) * r;
          y = cy + Math.sin(baseAngle + jitter) * r;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(244, 63, 94, ${0.32 * intensity})`;
        ctx.lineWidth = 6.4;
        ctx.stroke();

        ctx.strokeStyle = `rgba(244, 63, 94, ${0.85 * intensity})`;
        ctx.lineWidth = 3.0;
        ctx.stroke();

        ctx.strokeStyle = `rgba(10, 4, 12, ${0.95 * intensity})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    function renderFrame(dt: number, nowSec: number, animate: boolean) {
      if (!ctx) return;
      const cx = width * 0.5;
      const cy = height * 0.44;
      const ringRadius = Math.min(width, height) * 0.19;
      const boost = hoveredRef.current ? 1.65 : 1.0;

      ctx.fillStyle = cachedBg ?? '#03050c';
      ctx.fillRect(0, 0, width, height);

      // Infinite Void radial warp streaks
      for (const s of streaks) {
        if (animate) {
          s.dist += s.speed * boost * dt * 45;
          if (s.dist > Math.max(width, height) * 0.72) {
            s.dist = ringRadius + 6;
            s.angle = Math.random() * Math.PI * 2;
          }
        }
        const x1 = cx + Math.cos(s.angle) * s.dist;
        const y1 = cy + Math.sin(s.angle) * s.dist;
        const x2 = cx + Math.cos(s.angle) * (s.dist + s.len);
        const y2 = cy + Math.sin(s.angle) * (s.dist + s.len);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = `rgba(129, 140, 248, ${s.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Swirling Cursed Energy particles
      for (const p of particles) {
        if (animate) {
          p.angle += p.speed * boost * dt;
        }
        const wobble = Math.sin(nowSec * 2.1 + p.angle * 3) * 5;
        const px = cx + Math.cos(p.angle) * (p.radius + wobble);
        const py = cy + Math.sin(p.angle) * (p.radius * 0.86 + wobble);
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Eclipsed Infinite Void singularity + multi-aura rim (cached gradient + soft rim stroke)
      if (cachedHalo) {
        ctx.fillStyle = cachedHalo;
        ctx.beginPath();
        ctx.arc(cx, cy, ringRadius * 1.9, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#020308';
      ctx.fill();

      ctx.lineWidth = 6.0;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.stroke();

      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#eef2f7';
      ctx.stroke();

      // Black Flash (Kokusen) crackling burst
      if (animate) {
        flashCooldown -= dt;
        if (flashCooldown <= 0) {
          flashTimer = 0.28;
          flashCooldown = 2.2 + Math.random() * 1.6;
        }
        if (flashTimer > 0) {
          drawBlackFlash(cx, cy, ringRadius, Math.min(1, flashTimer / 0.28));
          flashTimer = Math.max(0, flashTimer - dt);
        }
      }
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
      aria-label="Jujutsu Kaisen animated Domain Expansion Infinite Void and Black Flash visual"
      className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#03050c]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3.5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="rounded border border-indigo-400/35 bg-[#04060a]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-indigo-300">
            {hovered ? 'BLACK FLASH // KOKUSEN' : 'DOMAIN // INFINITE VOID'}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#38bdf8]" />
        </div>

        <div className="flex items-end justify-between">
          <span className="font-mono text-[10px] tracking-widest text-white/45">
            呪術廻戦
          </span>
          <span className="font-mono text-[9px] uppercase tracking-wider text-accent/80">
            CURSED ENERGY
          </span>
        </div>
      </div>
    </div>
  );
}
