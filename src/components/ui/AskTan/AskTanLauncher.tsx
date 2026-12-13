import { Suspense, lazy, useRef, useState } from 'react';
import { Sparkles, X } from 'lucide-react';

const AskTanPanel = lazy(() => import('./AskTanPanel'));

export function AskTanLauncher() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const toggleOpen = () => {
    setHasOpened(true);
    setOpen((prev) => !prev);
  };

  return (
    <>
      {hasOpened && (
        <Suspense
          fallback={
            open ? (
              <div
                role="status"
                aria-label="Loading AskTan"
                className="fixed bottom-20 right-6 z-[110] rounded-xl border border-accent/30 bg-[#070b14]/95 px-4 py-3 font-mono text-xs text-accent shadow-[0_0_28px_var(--accent-glow)]"
              >
                INIT // ASKTAN...
              </div>
            ) : null
          }
        >
          <AskTanPanel
            open={open}
            onClose={() => setOpen(false)}
            launcherRef={launcherRef}
          />
        </Suspense>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={toggleOpen}
        aria-expanded={open}
        aria-controls="asktan-panel"
        aria-label={open ? 'Close AskTan chat' : 'Open AskTan chat'}
        className="fixed bottom-4 right-4 z-[90] inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/45 bg-[#070c16]/92 px-4 py-2 font-mono text-xs font-semibold tracking-wide text-ink shadow-[0_0_24px_var(--accent-glow),0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md transition hover:border-accent hover:text-accent sm:bottom-6 sm:right-6"
      >
        {open ? (
          <X className="h-4 w-4 text-accent" aria-hidden="true" />
        ) : (
          <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
        )}
        <span>AskTan</span>
      </button>
    </>
  );
}
