import { useEffect, useRef } from 'react';

export interface CursorOptions {
  /** Multiplier for parallax intensity (default: 1.0) */
  sensitivity?: number;
  /** Smoothing factor 0.01 (floaty) to 0.25 (snappy) */
  damping?: number;
}

export function useCursorDynamics({
  sensitivity = 1.0,
  damping = 0.08,
}: CursorOptions = {}) {
  const normalizedRef = useRef({ x: 0, y: 0 });
  const reticleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isTouch) return;

    let targetX = 0; // -1 to 1
    let targetY = 0; // -1 to 1
    let curX = 0;
    let curY = 0;

    let rawTargetX = window.innerWidth / 2;
    let rawTargetY = window.innerHeight / 2;
    let rawCurX = rawTargetX;
    let rawCurY = rawTargetY;

    const root = document.documentElement;
    root.style.setProperty('--cursor-sens', String(sensitivity));

    const onPointerMove = (e: PointerEvent) => {
      rawTargetX = e.clientX;
      rawTargetY = e.clientY;
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;

      // Per-card local spotlight & subtle 3D tilt
      const cards = document.querySelectorAll<HTMLElement>('.sys-card');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        card.style.setProperty('--card-mx', `${lx}px`);
        card.style.setProperty('--card-my', `${ly}px`);

        const inside =
          lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height;
        if (inside) {
          const rx = (ly / rect.height - 0.5) * -6 * sensitivity;
          const ry = (lx / rect.width - 0.5) * 6 * sensitivity;
          card.style.setProperty('--tilt-x', `${rx.toFixed(2)}deg`);
          card.style.setProperty('--tilt-y', `${ry.toFixed(2)}deg`);
        } else {
          card.style.setProperty('--tilt-x', '0deg');
          card.style.setProperty('--tilt-y', '0deg');
        }
      });
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    let rafId = 0;
    const tick = () => {
      curX += (targetX - curX) * damping;
      curY += (targetY - curY) * damping;
      rawCurX += (rawTargetX - rawCurX) * (damping * 1.6);
      rawCurY += (rawTargetY - rawCurY) * (damping * 1.6);

      normalizedRef.current.x = curX * sensitivity;
      normalizedRef.current.y = curY * sensitivity;

      root.style.setProperty('--mx', curX.toFixed(4));
      root.style.setProperty('--my', curY.toFixed(4));

      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${rawCurX}px, ${rawCurY}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [sensitivity, damping]);

  return { normalizedRef, reticleRef };
}
