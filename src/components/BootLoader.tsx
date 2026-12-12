import { useEffect, useState } from 'react';

interface BootLoaderProps {
  onComplete: () => void;
}

const BOOT_STORAGE_KEY = 'th_portfolio_booted';

const BOOT_LOGS = [
  '[0.04s] INIT_KERNEL // REACT_RUNTIME',
  '[0.16s] BIND_CONTEXT // WEBGL_ES_1.0',
  '[0.29s] COMPILE_SHADER // RAY_SPHERE_FBM',
  '[0.42s] STATUS // ALL_SYSTEMS_NOMINAL',
];

function hasBootedBefore(): boolean {
  try {
    return window.localStorage.getItem(BOOT_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function shouldSkipBoot(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    hasBootedBefore()
  );
}

export function BootLoader({ onComplete }: BootLoaderProps) {
  const [skipImmediate] = useState(shouldSkipBoot);
  const [progress, setProgress] = useState(skipImmediate ? 100 : 0);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(skipImmediate);

  useEffect(() => {
    if (skipImmediate) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 420;

    let rafId = 0;
    let holdTimer = 0;
    let hideTimer = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(step);
      } else {
        holdTimer = window.setTimeout(() => {
          try {
            window.localStorage.setItem(BOOT_STORAGE_KEY, '1');
          } catch {
            // Ignore storage access errors in restricted contexts
          }
          setExiting(true);
          onComplete();
          hideTimer = window.setTimeout(() => setHidden(true), 270);
        }, 40);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(hideTimer);
    };
  }, [onComplete, skipImmediate]);

  if (hidden) return null;

  const visibleLines = Math.max(1, Math.ceil((progress / 100) * BOOT_LOGS.length));

  return (
    <div
      className={`boot-loader ${exiting ? 'boot-exit' : ''}`}
      role="status"
      aria-label="Loading System Interface"
    >
      <div className="boot-box">
        <div className="boot-head">
          <span>T.HIMEL // BOOT_SEQ_v2.6</span>
          <span>{progress}%</span>
        </div>

        <div className="boot-bar-track">
          <div className="boot-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="boot-logs">
          {BOOT_LOGS.slice(0, visibleLines).map((line) => (
            <div key={line} className="boot-log-line">
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
