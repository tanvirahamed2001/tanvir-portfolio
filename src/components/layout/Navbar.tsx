import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { siteContent } from '../../data/content';

export function Navbar() {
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
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-canvas/85 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#top"
          aria-label="Tanvir Ahamed Himel — Back to top"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-surface font-mono text-sm font-semibold tracking-tight text-ink transition hover:border-accent/60 hover:text-accent"
        >
          {siteContent.nav.brand}
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {siteContent.nav.items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`text-sm font-medium transition ${
                      isActive
                        ? 'text-accent'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={siteContent.nav.resume.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3.5 py-1.5 font-mono text-xs font-semibold text-accent-ink transition hover:brightness-110"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteContent.nav.resume.label}</span>
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={siteContent.nav.resume.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 font-mono text-xs font-semibold text-accent-ink transition hover:brightness-110"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteContent.nav.resume.label}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-white/10 bg-surface text-ink transition hover:border-accent/50"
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
          className="border-t border-white/[0.08] bg-surface px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteContent.nav.items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-11 items-center rounded-md px-3 text-base font-medium transition ${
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
