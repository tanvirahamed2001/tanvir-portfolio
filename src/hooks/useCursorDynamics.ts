import { useEffect, useRef } from 'react';

export interface CursorOptions {
  /** Multiplier for parallax intensity (default: 1.0) */
  sensitivity?: number;
  /** Smoothing factor 0.01 (floaty) to 0.25 (snappy) */
  damping?: number;
}

interface CardTiltState {
  tx: number;
  ty: number;
  gx: number;
  gy: number;
  mx: number;
  my: number;
}

function smootherstep(t: number): number {
  const u = Math.min(1, Math.max(0, t));
  return u * u * u * (u * (u * 6 - 15) + 10);
}

export function useCursorDynamics({
  sensitivity = 1.0,
  damping = 0.08,
}: CursorOptions = {}) {
  const normalizedRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let maxX = Math.max(0, document.documentElement.scrollWidth - vw);
    let maxY = Math.max(0, document.documentElement.scrollHeight - vh);

    let targetX = 0; // -1 to 1
    let targetY = 0; // -1 to 1
    let curX = 0;
    let curY = 0;

    let pointerActive = false;
    let nearOuterBezel = false;
    let edgePresence = 0;
    let clientX = vw / 2;
    let clientY = vh / 2;
    let hoveringFixedControl = false;
    let clickPauseUntil = 0;
    let hoveredCard: HTMLElement | null = null;

    let smoothEdgeX = 0;
    let smoothEdgeY = 0;
    let velX = 0;
    let velY = 0;
    let prevNow = 0;

    let virtualX = window.scrollX;
    let virtualY = window.scrollY;
    let isApplyingScroll = false;

    function updateBounds() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      maxX = Math.max(0, document.documentElement.scrollWidth - vw);
      maxY = Math.max(0, document.documentElement.scrollHeight - vh);
    }

    function onWindowResize() {
      updateBounds();
      clickPauseUntil = Math.max(clickPauseUntil, performance.now() + 450);
      velX = 0;
      velY = 0;
      smoothEdgeX = 0;
      smoothEdgeY = 0;
      edgePresence = 0;
      virtualX = window.scrollX;
      virtualY = window.scrollY;
    }

    const boundsObserver = new ResizeObserver(updateBounds);
    boundsObserver.observe(document.documentElement);
    window.addEventListener('resize', onWindowResize);

    let heroEl: HTMLElement | null = null;
    let hudEl: HTMLElement | null = null;
    let prevHeroX = Number.NaN;
    let prevHeroY = Number.NaN;
    let prevHudX = Number.NaN;
    let prevHudY = Number.NaN;

    const activeCards = new Map<HTMLElement, CardTiltState>();

    const onExternalScroll = () => {
      if (isApplyingScroll) return;
      virtualX = window.scrollX;
      virtualY = window.scrollY;
    };

    const onProgrammaticScroll = (e: Event) => {
      const pauseMs = (e as CustomEvent<number>).detail ?? 720;
      clickPauseUntil = Math.max(clickPauseUntil, performance.now() + pauseMs);
    };

    const onPointerDown = (e: PointerEvent) => {
      clickPauseUntil = Math.max(clickPauseUntil, performance.now() + 700);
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
      nearOuterBezel =
        clientX <= 14 || clientX >= vw - 14 || clientY <= 14 || clientY >= vh - 14;

      const el = e.target as HTMLElement | null;
      hoveringFixedControl =
        el?.closest('header a, header button, .globe-hud button') !== null;
      hoveredCard = el?.closest<HTMLElement>('.sys-card') ?? null;

      targetX = (e.clientX / Math.max(1, vw)) * 2 - 1;
      targetY = (e.clientY / Math.max(1, vh)) * 2 - 1;
    };

    const onDocumentLeave = () => {
      pointerActive = false;
      hoveringFixedControl = false;
      hoveredCard = null;
      if (!nearOuterBezel) {
        targetX = 0;
        targetY = 0;
      }
    };

    const onWindowBlur = () => {
      pointerActive = false;
      nearOuterBezel = false;
      hoveringFixedControl = false;
      hoveredCard = null;
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener('scroll', onExternalScroll, { passive: true });
    window.addEventListener('portfolio:programmatic-scroll', onProgrammaticScroll);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('mouseleave', onDocumentLeave);

    let rafId = 0;
    const tick = (now: number) => {
      const dt = prevNow ? Math.min(3, Math.max(0.25, (now - prevNow) / 16.6667)) : 1;
      prevNow = now;

      // Global normalized cursor parallax (for WebGL globe + hero/hud layers)
      const parAlpha = 1 - Math.pow(1 - damping, dt);
      curX += (targetX - curX) * parAlpha;
      curY += (targetY - curY) * parAlpha;

      normalizedRef.current.x = curX * sensitivity;
      normalizedRef.current.y = curY * sensitivity;

      if (!heroEl || !heroEl.isConnected) {
        heroEl = document.querySelector<HTMLElement>('.hero-content');
      }
      if (heroEl) {
        const hx = -curX * sensitivity * 14;
        const hy = -curY * sensitivity * 10;
        if (
          Number.isNaN(prevHeroX) ||
          Math.abs(hx - prevHeroX) > 0.02 ||
          Math.abs(hy - prevHeroY) > 0.02
        ) {
          prevHeroX = hx;
          prevHeroY = hy;
          heroEl.style.transform = `translate3d(${hx.toFixed(2)}px, ${hy.toFixed(2)}px, 0)`;
        }
      }

      if (!hudEl || !hudEl.isConnected) {
        hudEl = document.querySelector<HTMLElement>('.globe-hud');
      }
      if (hudEl) {
        const dx = curX * sensitivity * 8;
        const dy = curY * sensitivity * 6;
        if (
          Number.isNaN(prevHudX) ||
          Math.abs(dx - prevHudX) > 0.02 ||
          Math.abs(dy - prevHudY) > 0.02
        ) {
          prevHudX = dx;
          prevHudY = dy;
          hudEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
        }
      }

      // Fade edge presence gracefully on corner exit (no sudden stop at OS screen bezel)
      if (pointerActive) {
        const upAlpha = 1 - Math.pow(1 - 0.14, dt);
        edgePresence += (1 - edgePresence) * upAlpha;
      } else {
        const decay = nearOuterBezel ? 0.94 : 0.84;
        edgePresence *= Math.pow(decay, dt);
        if (edgePresence < 0.004) {
          edgePresence = 0;
          nearOuterBezel = false;
          targetX = 0;
          targetY = 0;
        }
      }

      // C2-continuous quintic edge/corner intensity
      let rawEdgeX = 0;
      let rawEdgeY = 0;
      const activeWeight = hoveringFixedControl || now < clickPauseUntil ? 0 : edgePresence;

      if (activeWeight > 0.004) {
        const zoneX = Math.min(260, Math.max(130, vw * 0.21));
        const zoneY = Math.min(200, Math.max(105, vh * 0.19));

        if (clientX < zoneX) {
          rawEdgeX = -smootherstep((zoneX - clientX) / zoneX);
        } else if (clientX > vw - zoneX) {
          rawEdgeX = smootherstep((clientX - (vw - zoneX)) / zoneX);
        }

        if (clientY < zoneY) {
          rawEdgeY = -smootherstep((zoneY - clientY) / zoneY);
        } else if (clientY > vh - zoneY) {
          rawEdgeY = smootherstep((clientY - (vh - zoneY)) / zoneY);
        }

        rawEdgeX *= activeWeight;
        rawEdgeY *= activeWeight;
      }

      // Two-stage critically-damped velocity filter for butter-smooth corner acceleration & glide
      const stageAlpha = 1 - Math.pow(1 - 0.08, dt);
      const velAlpha = 1 - Math.pow(1 - 0.07, dt);

      smoothEdgeX += (rawEdgeX - smoothEdgeX) * stageAlpha;
      smoothEdgeY += (rawEdgeY - smoothEdgeY) * stageAlpha;

      const cornerBoost = smoothEdgeX !== 0 && smoothEdgeY !== 0 ? 1.15 : 1;
      velX += (smoothEdgeX * 6.8 * cornerBoost - velX) * velAlpha;
      velY += (smoothEdgeY * 7.4 * cornerBoost - velY) * velAlpha;

      if (now >= clickPauseUntil && (Math.abs(velX) > 0.015 || Math.abs(velY) > 0.015)) {
        const nextX = Math.max(0, Math.min(maxX, virtualX + velX * dt));
        const nextY = Math.max(0, Math.min(maxY, virtualY + velY * dt));
        if (Math.abs(nextX - virtualX) > 0.005 || Math.abs(nextY - virtualY) > 0.005) {
          virtualX = nextX;
          virtualY = nextY;
          isApplyingScroll = true;
          window.scrollTo(nextX, nextY);
          isApplyingScroll = false;
        }
      }

      // Single-card lerped 3D tilt, spotlight & glare (zero querySelectorAll thrash)
      let hoverTargetTx = 0;
      let hoverTargetTy = 0;
      let hoverTargetGx = 50;
      let hoverTargetGy = 50;
      let hoverTargetMx = 0;
      let hoverTargetMy = 0;

      if (hoveredCard && hoveredCard.isConnected) {
        const rect = hoveredCard.getBoundingClientRect();
        const lx = clientX - rect.left;
        const ly = clientY - rect.top;
        const isThreeD = hoveredCard.classList.contains('sys-card-3d');
        const maxTilt = isThreeD ? 7.5 : 6;

        hoverTargetMx = lx;
        hoverTargetMy = ly;
        hoverTargetTx = (ly / Math.max(1, rect.height) - 0.5) * -maxTilt * sensitivity;
        hoverTargetTy = (lx / Math.max(1, rect.width) - 0.5) * maxTilt * sensitivity;
        hoverTargetGx = (lx / Math.max(1, rect.width)) * 100;
        hoverTargetGy = (ly / Math.max(1, rect.height)) * 100;

        if (!activeCards.has(hoveredCard)) {
          activeCards.set(hoveredCard, {
            tx: 0,
            ty: 0,
            gx: 50,
            gy: 50,
            mx: rect.width / 2,
            my: rect.height / 2,
          });
        }
      }

      const cardAlpha = 1 - Math.pow(1 - 0.11, dt);
      activeCards.forEach((state, card) => {
        if (!card.isConnected) {
          activeCards.delete(card);
          return;
        }

        const isHovered = card === hoveredCard;
        const tTx = isHovered ? hoverTargetTx : 0;
        const tTy = isHovered ? hoverTargetTy : 0;
        const tGx = isHovered ? hoverTargetGx : 50;
        const tGy = isHovered ? hoverTargetGy : 50;
        const tMx = isHovered ? hoverTargetMx : state.mx;
        const tMy = isHovered ? hoverTargetMy : state.my;

        state.tx += (tTx - state.tx) * cardAlpha;
        state.ty += (tTy - state.ty) * cardAlpha;
        state.gx += (tGx - state.gx) * cardAlpha;
        state.gy += (tGy - state.gy) * cardAlpha;
        state.mx += (tMx - state.mx) * cardAlpha;
        state.my += (tMy - state.my) * cardAlpha;

        card.style.setProperty('--tilt-x', `${state.tx.toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${state.ty.toFixed(2)}deg`);
        card.style.setProperty('--card-mx', `${state.mx.toFixed(1)}px`);
        card.style.setProperty('--card-my', `${state.my.toFixed(1)}px`);

        if (card.classList.contains('sys-card-3d')) {
          card.style.setProperty('--glare-x', `${state.gx.toFixed(1)}%`);
          card.style.setProperty('--glare-y', `${state.gy.toFixed(1)}%`);
        }

        if (!isHovered && Math.abs(state.tx) < 0.01 && Math.abs(state.ty) < 0.01) {
          card.style.setProperty('--tilt-x', '0deg');
          card.style.setProperty('--tilt-y', '0deg');
          if (card.classList.contains('sys-card-3d')) {
            card.style.setProperty('--glare-x', '50%');
            card.style.setProperty('--glare-y', '50%');
          }
          activeCards.delete(card);
        }
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      boundsObserver.disconnect();
      window.removeEventListener('resize', onWindowResize);
      window.removeEventListener('scroll', onExternalScroll);
      window.removeEventListener('portfolio:programmatic-scroll', onProgrammaticScroll);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('mouseleave', onDocumentLeave);
      if (heroEl) heroEl.style.transform = '';
      if (hudEl) hudEl.style.transform = '';
    };
  }, [sensitivity, damping]);

  return { normalizedRef };
}
