import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteContent } from '../../data/content';
import { AudioToggle } from '../ui/AudioToggle';

interface NavbarProps {
  fps: number;
}

export function Navbar({ fps }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sectionIds = siteContent.nav.items.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#04060a]/75 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-6"
      >
        <a
          href="#top"
          aria-label="Tanvir Ahamed Himel — Back to top"
          className="inline-flex shrink-0 items-center gap-2.5 font-mono text-xs tracking-wider text-ink transition hover:text-accent sm:text-[13px]"
        >
          <span className="status-dot" aria-hidden="true" />
          <span className="hidden sm:inline">{siteContent.nav.brand}</span>
          <span className="sm:hidden">{siteContent.nav.brandShort}</span>
        </a>

        {/* Desktop HUD links */}
        <ul className="hidden items-center gap-5 lg:flex">
          {siteContent.nav.items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`font-mono text-xs transition ${
                    isActive ? 'text-accent' : 'text-ink-secondary hover:text-accent'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right HUD telemetry + actions */}
        <div className="flex items-center gap-2.5">
          <AudioToggle />

          <div
            className="hidden items-center gap-3 font-mono text-[11px] text-ink-secondary md:flex"
            aria-label="Renderer telemetry"
          >
            <span className="tabular-nums text-ink">{fps} FPS</span>
            <span>GLSL ES 1.0</span>
          </div>

          <a
            href={siteContent.nav.resume.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-8 items-center gap-1 rounded-md border border-accent/35 bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-accent transition hover:border-accent hover:bg-accent/20"
          >
            <span>{siteContent.nav.resume.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border border-white/10 bg-surface text-ink transition hover:border-accent/50 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-white/[0.08] bg-[#070a10]/95 px-6 py-4 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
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
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
