import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface LoadingScreenProps {
  ready: boolean;
}

export function LoadingScreen({ ready }: LoadingScreenProps) {
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(() => !shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = 'hidden';
    const startTime = performance.now();

    const timer = window.setInterval(() => {
      const elapsed = performance.now() - startTime;
      setProgress((prev) => {
        const target = ready ? 100 : Math.min(88, Math.floor((elapsed / 1000) * 88));
        const step = ready ? 12 : 4;
        const next = Math.min(100, Math.max(prev + step, target));
        if (next >= 100 || elapsed >= 1500) {
          window.clearInterval(timer);
          window.setTimeout(() => {
            setVisible(false);
            document.body.style.overflow = '';
          }, 260);
          return 100;
        }
        return next;
      });
    }, 30);

    return () => {
      window.clearInterval(timer);
      document.body.style.overflow = '';
    };
  }, [ready, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  const radius = 78;
  const strokeWidth = 3;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#04060a]"
          aria-label="Loading portfolio"
          role="status"
        >
          <div className="relative flex h-[210px] w-[210px] items-center justify-center">
            <div className="absolute inset-0 rounded-full shadow-[0_0_55px_rgba(56,189,248,0.12)]" />

            <svg className="absolute h-full w-full -rotate-90" viewBox="0 0 200 200">
              <defs>
                <linearGradient id="hud-loader-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="55%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>

              <circle
                cx="100"
                cy="100"
                r={radius}
                stroke="#0f172a"
                strokeWidth={strokeWidth}
                fill="none"
              />

              <circle
                cx="100"
                cy="100"
                r={radius}
                stroke="url(#hud-loader-grad)"
                strokeWidth={strokeWidth}
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{
                  transition: 'stroke-dashoffset 60ms linear',
                  filter: 'drop-shadow(0 0 6px rgba(56, 189, 248, 0.45))',
                }}
              />
            </svg>

            <div className="absolute flex h-[144px] w-[144px] flex-col items-center justify-center rounded-full border border-white/[0.06] bg-[#080c14] shadow-inner">
              <span className="font-display text-5xl font-bold tracking-tighter text-ink tabular-nums">
                {progress}
              </span>
              <span className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-accent">
                SYSTEM // GLSL
              </span>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.35em] text-ink-secondary">
              Initializing Telemetry
            </span>
            <span className="status-dot" aria-hidden="true" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
