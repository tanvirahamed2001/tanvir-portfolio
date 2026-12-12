import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import type { ProjectItem } from '../../data/content';

interface ProjectDashboardProps {
  project: ProjectItem;
}

export function ProjectDashboard({ project }: ProjectDashboardProps) {
  const { dashboard, id } = project;
  const shouldReduceMotion = useReducedMotion();
  const gradientId = useId();
  const drawerId = `telemetry-${id}`;
  const containerRef = useRef<HTMLDivElement>(null);

  const [expanded, setExpanded] = useState(false);
  const [series, setSeries] = useState<number[]>(dashboard.sparkline);
  const [tickCount, setTickCount] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (shouldReduceMotion || !el) return;

    let interval = 0;
    const startInterval = () => {
      if (interval || document.hidden) return;
      interval = window.setInterval(() => {
        setSeries((prev) => {
          const nextVal = Math.max(
            28,
            Math.min(
              98,
              (prev[prev.length - 1] ?? 75) + Math.round((Math.random() - 0.48) * 6),
            ),
          );
          return [...prev.slice(1), nextVal];
        });
        setTickCount((c) => c + 1);
      }, 1800);
    };

    const stopInterval = () => {
      if (!interval) return;
      window.clearInterval(interval);
      interval = 0;
    };

    let inView = false;
    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) {
          startInterval();
        } else {
          stopInterval();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(el);

    const onVisibility = () => {
      if (document.hidden || !inView) {
        stopInterval();
      } else {
        startInterval();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stopInterval();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [shouldReduceMotion]);

  const width = 280;
  const height = 52;
  const padY = 6;
  const minVal = Math.min(...series) - 8;
  const maxVal = Math.max(...series) + 4;
  const span = Math.max(maxVal - minVal, 1);

  const coords = series.map((val, idx) => {
    const x = (idx / Math.max(series.length - 1, 1)) * width;
    const y = height - padY - ((val - minVal) / span) * (height - padY * 2);
    return { x, y };
  });

  const linePath = coords
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  const lastPoint = coords[coords.length - 1] ?? { x: width, y: height / 2 };
  const liveSample = series[series.length - 1] ?? dashboard.utilization;

  return (
    <div
      ref={containerRef}
      className="mt-4 rounded-xl border border-white/[0.1] bg-[#04070d]/[0.95] p-4 sm:p-5"
    >
      {/* Top telemetry status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-2.5 font-mono text-[10px]">
        <div className="flex items-center gap-2 text-emerald">
          <span className="status-dot" aria-hidden="true" />
          <span>LIVE // NOMINAL</span>
        </div>
        <span className="tracking-wider text-ink-muted">{dashboard.protocol}</span>
      </div>

      {/* 4 KPI counters */}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {dashboard.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-white/[0.06] bg-[#0b0f17]/90 px-2.5 py-1.5"
          >
            <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
              {kpi.label}
            </p>
            <p className="mt-0.5 truncate font-mono text-xs font-semibold tabular-nums text-ink">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      {/* Animated SVG sparkline / area chart */}
      <div className="mt-3 rounded-lg border border-white/[0.06] bg-[#070b12] px-2.5 py-2">
        <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-ink-muted">
          <span className="inline-flex items-center gap-1 text-accent">
            <Activity className="h-3 w-3" aria-hidden="true" />
            <span>TELEMETRY STREAM</span>
          </span>
          <span className="tabular-nums text-ink-secondary">{liveSample}% idx</span>
        </div>

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-12 w-full overflow-visible"
          role="img"
          aria-label={`${project.title} live telemetry sparkline`}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#34d399" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill={`url(#${gradientId})`} />
          <path
            d={linePath}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.75"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle cx={lastPoint.x} cy={lastPoint.y} r="3" fill="#34d399" />
        </svg>
      </div>

      {/* Load / utilization gauge bar + Expand button */}
      <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <div className="mb-1 flex items-center justify-between font-mono text-[10px]">
            <span className="text-ink-muted">{dashboard.utilizationLabel}</span>
            <span className="tabular-nums text-emerald">{dashboard.utilization}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-emerald transition-all duration-500"
              style={{ width: `${dashboard.utilization}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls={drawerId}
          className="inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-1 rounded-md border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent transition hover:border-accent hover:bg-accent/20 sm:min-h-9 sm:w-auto"
        >
          <span>{expanded ? 'Hide Telemetry' : 'Expand Telemetry'}</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Expanded node-pipeline architecture diagram + live readout */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={drawerId}
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3.5 space-y-3 border-t border-white/[0.08] pt-3.5">
              <div>
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-ink-muted">
                  <span>PIPELINE ARCHITECTURE</span>
                  <span className="tabular-nums text-accent">
                    SEQ #{String(tickCount).padStart(3, '0')} // {liveSample}u
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {dashboard.pipelineNodes.map((node, idx) => (
                    <div key={node} className="flex items-center gap-1.5">
                      <span className="rounded border border-accent/25 bg-[#0b0f17] px-2 py-1 font-mono text-[10px] text-ink">
                        {node}
                      </span>
                      {idx < dashboard.pipelineNodes.length - 1 && (
                        <ArrowRight className="h-3 w-3 shrink-0 text-accent/70" aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
