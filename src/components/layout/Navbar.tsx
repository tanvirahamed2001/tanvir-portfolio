import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../../data/content';
import { AudioToggle } from '../ui/AudioToggle';

interface NavbarProps {
  fps: number;
}

export function Navbar({ fps }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const sectionIds = siteContent.nav.items.map((item) => item.id);
    let rafId = 0;

    function updateActiveSection() {
      rafId = 0;
      const scrollY = window.scrollY;
      if (scrollY < 160) {
        setActiveId('');
        return;
      }

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? '');
        return;
      }

      const threshold = window.innerHeight * 0.38;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      setActiveId(current);
    }

    function scheduleSpy() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    }

    updateActiveSection();
    window.addEventListener('scroll', scheduleSpy, { passive: true });
    window.addEventListener('resize', scheduleSpy);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSpy);
      window.removeEventListener('resize', scheduleSpy);
    };
  }, []);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#04060a]/85 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto grid h-14 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:h-16 sm:px-6 lg:px-8"
      >
        {/* Left: ambient music icon button + compact FPS pill (keeps top-right clear) */}
        <div className="flex shrink-0 items-center gap-2.5 justify-self-start">
          <AudioToggle />
          <span
            className="hidden rounded-md border border-white/10 bg-surface px-2.5 py-1 font-mono text-[11px] tabular-nums text-ink-secondary sm:max-md:inline-flex lg:inline-flex"
            aria-label="Renderer framerate"
          >
            <span className="text-ink">{fps}</span>
            <span className="ml-1 text-ink-muted">FPS</span>
          </span>
        </div>

        {/* Centered Tablet & Desktop nav links */}
        <div className="justify-self-center">
          <div className="md:hidden" aria-hidden="true" />
          <ul className="hidden items-center whitespace-nowrap md:flex md:gap-3.5 lg:gap-6">
            {siteContent.nav.items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`font-mono text-[11px] transition lg:text-xs ${
                      isActive ? 'text-accent' : 'text-ink-secondary hover:text-accent'
                    }`}
                  >
                    <span className="mr-1 text-[10px] opacity-55">{item.prefix}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: mobile drawer toggle below md; empty on md+ */}
        <div className="flex items-center justify-self-end">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-white/10 bg-surface text-ink transition hover:border-accent/50 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Smooth Animated Mobile Drawer (< 768px) */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#070a10]/[0.96] md:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {siteContent.nav.items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-11 items-center rounded-md px-3 font-mono text-sm transition ${
                        isActive
                          ? 'bg-accent/10 text-accent'
                          : 'text-ink-secondary hover:bg-white/[0.04] hover:text-ink'
                      }`}
                    >
                      <span className="mr-1.5 text-[11px] opacity-55">{item.prefix}</span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
