import { useEffect, useState } from 'react';

interface BootLoaderProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  '[0.04s] INIT_KERNEL // REACT_STRICT_RUNTIME',
  '[0.21s] BIND_CONTEXT // WEBGL_ES_1.0',
  '[0.48s] COMPILE_SHADER // RAY_SPHERE_FBM',
  '[0.79s] SYNC_TELEMETRY // ORBITAL_RING_ACTIVE',
  '[1.00s] STATUS // ALL_SYSTEMS_NOMINAL',
];

export function BootLoader({ onComplete }: BootLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setHidden(true);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1250;

    let rafId = 0;
    const step = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(step);
      } else {
        window.setTimeout(() => {
          setExiting(true);
          onComplete();
          window.setTimeout(() => setHidden(true), 650);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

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
