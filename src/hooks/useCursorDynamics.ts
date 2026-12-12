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

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isTouch) return;

    let targetX = 0; // -1 to 1
    let targetY = 0; // -1 to 1
    let curX = 0;
    let curY = 0;

    let pointerActive = false;
    let clientX = window.innerWidth / 2;
    let clientY = window.innerHeight / 2;
    let hoveringFixedControl = false;
    let clickPauseUntil = 0;

    let velX = 0;
    let velY = 0;
    let fracX = 0;
    let fracY = 0;
    let prevNow = 0;

    const root = document.documentElement;
    root.style.setProperty('--cursor-sens', String(sensitivity));
    root.style.setProperty('--edge-drift-x', '0px');
    root.style.setProperty('--edge-drift-y', '0px');

    const onPointerDown = (e: PointerEvent) => {
      clickPauseUntil = performance.now() + 700;
      if (e.pointerType === 'mouse') {
        clientX = e.clientX;
        clientY = e.clientY;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;

      pointerActive = true;
      clientX = e.clientX;
      clientY = e.clientY;
      hoveringFixedControl =
        (e.target as HTMLElement | null)?.closest('header a, header button, .globe-hud button') !==
        null;

      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;

      // Per-card local spotlight, glare & 3D perspective tilt
      const cards = document.querySelectorAll<HTMLElement>('.sys-card');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        card.style.setProperty('--card-mx', `${lx}px`);
        card.style.setProperty('--card-my', `${ly}px`);

        const isThreeD = card.classList.contains('sys-card-3d');
        const maxTilt = isThreeD ? 7.5 : 6;
        const inside = lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height;

        if (inside) {
          const rx = (ly / rect.height - 0.5) * -maxTilt * sensitivity;
          const ry = (lx / rect.width - 0.5) * maxTilt * sensitivity;
          card.style.setProperty('--tilt-x', `${rx.toFixed(2)}deg`);
          card.style.setProperty('--tilt-y', `${ry.toFixed(2)}deg`);

          if (isThreeD) {
            const gx = ((lx / Math.max(1, rect.width)) * 100).toFixed(1);
            const gy = ((ly / Math.max(1, rect.height)) * 100).toFixed(1);
            card.style.setProperty('--glare-x', `${gx}%`);
            card.style.setProperty('--glare-y', `${gy}%`);
          }
        } else {
          card.style.setProperty('--tilt-x', '0deg');
          card.style.setProperty('--tilt-y', '0deg');
          if (isThreeD) {
            card.style.setProperty('--glare-x', '50%');
            card.style.setProperty('--glare-y', '50%');
          }
        }
      });
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      pointerActive = false;
      hoveringFixedControl = false;
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('mouseleave', onPointerLeave);

    let rafId = 0;
    const tick = (now: number) => {
      const dt = prevNow ? Math.min(3, Math.max(0.25, (now - prevNow) / 16.6667)) : 1;
      prevNow = now;

      curX += (targetX - curX) * damping;
      curY += (targetY - curY) * damping;

      normalizedRef.current.x = curX * sensitivity;
      normalizedRef.current.y = curY * sensitivity;

      root.style.setProperty('--mx', curX.toFixed(4));
      root.style.setProperty('--my', curY.toFixed(4));

      // Edge & corner proximity smooth viewport scrolling
      let edgeX = 0;
      let edgeY = 0;
      if (pointerActive && !hoveringFixedControl && now >= clickPauseUntil) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const zoneX = Math.min(220, Math.max(110, vw * 0.17));
        const zoneY = Math.min(145, Math.max(85, vh * 0.15));

        if (clientX < zoneX) {
          edgeX = -Math.pow((zoneX - clientX) / zoneX, 1.55);
        } else if (clientX > vw - zoneX) {
          edgeX = Math.pow((clientX - (vw - zoneX)) / zoneX, 1.55);
        }

        if (clientY < zoneY) {
          edgeY = -Math.pow((zoneY - clientY) / zoneY, 1.65);
        } else if (clientY > vh - zoneY) {
          edgeY = Math.pow((clientY - (vh - zoneY)) / zoneY, 1.65);
        }
      }

      const cornerBoost = edgeX !== 0 && edgeY !== 0 ? 1.15 : 1;
      const targetVelX = edgeX * 9.5 * cornerBoost;
      const targetVelY = edgeY * 10.5 * cornerBoost;
      const edgeLerp = 1 - Math.pow(1 - 0.11, dt);

      velX += (targetVelX - velX) * edgeLerp;
      velY += (targetVelY - velY) * edgeLerp;

      if (Math.abs(velX) > 0.08 || Math.abs(velY) > 0.08) {
        fracX += velX * dt;
        fracY += velY * dt;
        const stepX = Math.trunc(fracX);
        const stepY = Math.trunc(fracY);
        fracX -= stepX;
        fracY -= stepY;

        if (stepX !== 0 || stepY !== 0) {
          const maxX = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
          const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          const nextX = Math.max(0, Math.min(maxX, window.scrollX + stepX));
          const nextY = Math.max(0, Math.min(maxY, window.scrollY + stepY));
          if (nextX !== window.scrollX || nextY !== window.scrollY) {
            window.scrollTo({
              left: nextX,
              top: nextY,
              behavior: 'instant' as ScrollBehavior,
            });
          }
        }
      } else {
        fracX = 0;
        fracY = 0;
      }

      root.style.setProperty('--edge-drift-x', `${(velX * -1.8).toFixed(2)}px`);
      root.style.setProperty('--edge-drift-y', `${(velY * -1.4).toFixed(2)}px`);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('mouseleave', onPointerLeave);
      root.style.setProperty('--edge-drift-x', '0px');
      root.style.setProperty('--edge-drift-y', '0px');
    };
  }, [sensitivity, damping]);

  return { normalizedRef };
}
