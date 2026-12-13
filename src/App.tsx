import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BootLoader } from './components/BootLoader';
import { Navbar } from './components/layout/Navbar';
import { GlobeHero } from './components/sections/GlobeHero';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Skills } from './components/sections/Skills';
import { CodingStats } from './components/sections/CodingStats';
import { AboutSection } from './components/sections/AboutSection';
import { ContactFooter, SiteFooter } from './components/sections/ContactFooter';
import { AskTanLauncher } from './components/ui/AskTan/AskTanLauncher';
import { useCursorDynamics } from './hooks/useCursorDynamics';

export function App() {
  const [fps, setFps] = useState(60);
  const [appReady, setAppReady] = useState(false);
  const panRatioRef = useRef(0.5);
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollAnimRafRef = useRef<number>(0);

  const { normalizedRef } = useCursorDynamics({
    sensitivity: 1.15,
    damping: 0.08,
  });

  const handleBootComplete = useCallback(() => {
    setAppReady(true);
  }, []);

  const handleFpsUpdate = useCallback((next: number) => {
    setFps((prev) => (prev === next ? prev : next));
  }, []);

  const animateScrollTo = useCallback(
    (targetX: number, targetY: number, durationMs = 680) => {
      if (scrollAnimRafRef.current) {
        window.cancelAnimationFrame(scrollAnimRafRef.current);
        scrollAnimRafRef.current = 0;
      }

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        window.scrollTo(targetX, targetY);
        return;
      }

      const startX = window.scrollX;
      const startY = window.scrollY;
      const dx = targetX - startX;
      const dy = targetY - startY;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) {
        window.scrollTo(targetX, targetY);
        return;
      }

      window.dispatchEvent(
        new CustomEvent('portfolio:programmatic-scroll', { detail: durationMs + 60 }),
      );

      const startTime = performance.now();
      let cancelled = false;

      const cancel = () => {
        cancelled = true;
        if (scrollAnimRafRef.current) {
          window.cancelAnimationFrame(scrollAnimRafRef.current);
          scrollAnimRafRef.current = 0;
        }
        window.removeEventListener('wheel', cancel);
        window.removeEventListener('touchstart', cancel);
      };

      window.addEventListener('wheel', cancel, { passive: true, once: true });
      window.addEventListener('touchstart', cancel, { passive: true, once: true });

      const step = (now: number) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - t, 5);
        window.scrollTo(startX + dx * eased, startY + dy * eased);

        if (t < 1) {
          scrollAnimRafRef.current = window.requestAnimationFrame(step);
        } else {
          scrollAnimRafRef.current = 0;
          window.removeEventListener('wheel', cancel);
          window.removeEventListener('touchstart', cancel);
        }
      };

      scrollAnimRafRef.current = window.requestAnimationFrame(step);
    },
    [],
  );

  useLayoutEffect(() => {
    function centerHorizontally() {
      const maxX = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
      if (maxX > 0) {
        window.scrollTo({
          left: Math.round(maxX / 2),
          top: window.scrollY,
          behavior: 'instant' as ScrollBehavior,
        });
        panRatioRef.current = 0.5;
      }
    }

    centerHorizontally();
    const rafId = window.requestAnimationFrame(centerHorizontally);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    let lastViewportW = window.innerWidth;
    let isResizing = false;
    let resizeTimer = 0;

    function syncHorizontalPosition() {
      isResizing = true;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        isResizing = false;
      }, 220);

      lastViewportW = window.innerWidth;
      const maxX = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
      if (maxX > 0) {
        window.dispatchEvent(
          new CustomEvent('portfolio:programmatic-scroll', { detail: 350 }),
        );
        window.scrollTo({
          left: Math.round(maxX * panRatioRef.current),
          top: window.scrollY,
          behavior: 'instant' as ScrollBehavior,
        });
      }
    }

    function onScrollPanTrack() {
      if (isResizing || window.innerWidth !== lastViewportW) return;
      const maxX = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
      if (maxX > 4) {
        panRatioRef.current = Math.min(1, Math.max(0, window.scrollX / maxX));
      }
    }

    function onViewportResize() {
      syncHorizontalPosition();
    }

    const stageObserver = stageRef.current
      ? new ResizeObserver(() => syncHorizontalPosition())
      : null;
    if (stageRef.current && stageObserver) {
      stageObserver.observe(stageRef.current);
    }

    function onKeyDown(e: KeyboardEvent) {
      const activeTag = document.activeElement?.tagName;
      if (
        activeTag === 'INPUT' ||
        activeTag === 'TEXTAREA' ||
        activeTag === 'SELECT' ||
        (document.activeElement as HTMLElement | null)?.isContentEditable
      ) {
        return;
      }

      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const maxX = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
        if (maxX <= 0) return;
        e.preventDefault();
        const delta = e.key === 'ArrowLeft' ? -Math.round(maxX * 0.5) : Math.round(maxX * 0.5);
        const nextX = Math.max(0, Math.min(maxX, window.scrollX + delta));
        panRatioRef.current = nextX / maxX;
        animateScrollTo(nextX, window.scrollY, 680);
      }
    }

    function onAnchorClick(e: MouseEvent) {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || e.defaultPrevented) return;
      const href = anchor.getAttribute('href');
      if (!href || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;

      e.preventDefault();
      const maxX = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
      const centerX = Math.round(maxX / 2);
      panRatioRef.current = 0.5;
      const top =
        href === '#top'
          ? 0
          : Math.max(0, target.getBoundingClientRect().top + window.scrollY - 76);
      animateScrollTo(centerX, top, 720);
      window.history.replaceState(null, '', href);
    }

    window.addEventListener('scroll', onScrollPanTrack, { passive: true });
    window.addEventListener('resize', onViewportResize);
    window.addEventListener('orientationchange', onViewportResize);
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onAnchorClick);

    return () => {
      window.clearTimeout(resizeTimer);
      stageObserver?.disconnect();
      if (scrollAnimRafRef.current) {
        window.cancelAnimationFrame(scrollAnimRafRef.current);
      }
      window.removeEventListener('scroll', onScrollPanTrack);
      window.removeEventListener('resize', onViewportResize);
      window.removeEventListener('orientationchange', onViewportResize);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onAnchorClick);
    };
  }, [animateScrollTo]);

  return (
    <div className="relative min-h-dvh-safe bg-canvas text-ink">
      <BootLoader onComplete={handleBootComplete} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[250] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-accent-ink"
      >
        Skip to main content
      </a>

      <div className={appReady ? 'app-ready' : ''}>
        <Navbar fps={fps} />

        <div ref={stageRef} className="spatial-stage relative min-h-dvh-safe">
          {/* Outer lateral wing orbit telemetry markers */}
          <div
            aria-hidden="true"
            className="spatial-wing pointer-events-none absolute inset-y-0 left-2.5 z-[2] select-none sm:left-6"
          >
            <div className="sticky top-24 font-mono text-[9px] tracking-[0.16em] text-accent/55 sm:text-[10px]">
              WEST SECTOR // -77&deg; ORBIT
            </div>
          </div>

          <div
            aria-hidden="true"
            className="spatial-wing pointer-events-none absolute inset-y-0 right-2.5 z-[2] select-none sm:right-6"
          >
            <div className="sticky top-24 font-mono text-[9px] tracking-[0.16em] text-accent/55 sm:text-[10px]">
              EAST SECTOR // +77&deg; ORBIT
            </div>
          </div>

          <main id="main-content" className="relative">
            <GlobeHero
              onFpsUpdate={handleFpsUpdate}
              cursorParallaxRef={normalizedRef}
            />
            <ContactFooter />
            <Projects />
            <Experience />
            <Skills />
            <CodingStats />
            <AboutSection />
          </main>

          <SiteFooter />
        </div>

        <AskTanLauncher />
      </div>
    </div>
  );
}

export default App;
