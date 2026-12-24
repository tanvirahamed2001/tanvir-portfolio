import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronUp, Film, Play } from 'lucide-react';
import type { ProjectDemoSlot, ProjectItem } from '../../data/content';

interface ProjectDashboardProps {
  project: ProjectItem;
  hideDemos?: boolean;
}

export function DemoReelSection({ demos }: { demos: ProjectDemoSlot[] }) {
  if (demos.length === 0) return null;

  return (
    <div className="mt-4 rounded-xl border border-white/[0.1] bg-[#04070d]/[0.92] p-3.5 sm:p-4">
      <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
        {demos.length === 1 ? 'Demo Reel' : 'Demo Reels'}
      </p>
      <div
        className={
          demos.length === 1
            ? 'mx-auto max-w-[780px]'
            : 'grid grid-cols-1 gap-3 md:grid-cols-2'
        }
      >
        {demos.map((demo, idx) => (
          <DemoVideoCard key={demo.id} demo={demo} index={idx} />
        ))}
      </div>
    </div>
  );
}

function DemoVideoCard({ demo, index }: { demo: ProjectDemoSlot; index: number }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = Boolean(demo.videoUrl.trim()) && !videoFailed;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#070b14]/90">
      {showVideo ? (
        <video
          controls
          playsInline
          preload="metadata"
          src={demo.videoUrl}
          poster={demo.posterUrl}
          aria-label={`Demo ${index + 1}: ${demo.title}`}
          onError={() => setVideoFailed(true)}
          className="aspect-video w-full bg-[#04060a] object-cover"
        />
      ) : (
        <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.14),rgba(109,40,217,0.12)_52%,#04060a_92%)] p-4 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px]"
          />
          <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded border border-white/10 bg-[#04060a]/85 px-2 py-0.5 font-mono text-[10px] text-accent">
            <Film className="h-3 w-3" aria-hidden="true" />
            <span>DEMO 0{index + 1}</span>
          </span>
          <span className="absolute right-2.5 top-2.5 rounded border border-violet-400/30 bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] tabular-nums text-violet-200">
            {demo.duration}
          </span>

          <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-[#070d18]/90 text-accent shadow-[0_0_24px_rgba(56,189,248,0.2)]">
            <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
          </div>
          <p className="relative z-10 mt-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            Video slot ready
          </p>
          <p className="relative z-10 mt-0.5 max-w-full truncate px-2 font-mono text-[10px] text-slate-400">
            {demo.placeholderPath}
          </p>
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between gap-1 border-t border-white/[0.06] px-3.5 py-2.5">
        <div className="flex items-start justify-between gap-2.5">
          <p className="font-display text-xs font-semibold leading-snug text-ink sm:text-[13px]">
            {demo.title}
          </p>
          <span className="shrink-0 rounded border border-violet-400/30 bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] tabular-nums text-violet-200">
            {demo.duration}
          </span>
        </div>
        <p className="font-mono text-[10px] leading-relaxed text-ink-secondary">
          {demo.caption}
        </p>
      </div>
    </div>
  );
}

export function ProjectDashboard({ project, hideDemos = false }: ProjectDashboardProps) {
  const { dashboard, id, demos, problemsSolved } = project;
  const shouldReduceMotion = useReducedMotion();
  const drawerId = `architecture-${id}`;
  const hasProblems = Boolean(problemsSolved && problemsSolved.length > 0);
  const hasDemos = Boolean(!hideDemos && demos && demos.length > 0);

  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-4 rounded-xl border border-white/[0.1] bg-[#04070d]/[0.95] p-4 sm:p-5">
      {/* Top system protocol bar */}
      <div className="flex items-center justify-end border-b border-white/[0.06] pb-2 font-mono text-[10px]">
        <span className="tracking-wider text-ink-muted">{dashboard.protocol}</span>
      </div>

      {/* 4 KPI counters */}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {dashboard.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-white/[0.06] bg-[#0b0f17]/90 px-2.5 py-2"
          >
            <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
              {kpi.label}
            </p>
            <p
              className={`mt-0.5 font-mono font-semibold tabular-nums text-ink ${
                kpi.detail ? 'text-sm sm:text-[15px]' : 'truncate text-xs'
              }`}
            >
              {kpi.value}
            </p>
            {kpi.detail && (
              <p className="mt-0.5 font-mono text-[10px] leading-snug text-ink-secondary">
                {kpi.detail}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Optional demo video slots */}
      {hasDemos && demos && (
        <div className="mt-4 border-t border-white/[0.06] pt-3.5">
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            {demos.length === 1 ? 'Demo Reel' : 'Demo Reels'}
          </p>
          <div
            className={
              demos.length === 1
                ? 'mx-auto max-w-[780px]'
                : 'grid grid-cols-1 gap-3 md:grid-cols-2'
            }
          >
            {demos.map((demo, idx) => (
              <DemoVideoCard key={demo.id} demo={demo} index={idx} />
            ))}
          </div>
        </div>
      )}

      {/* Architecture / engineering notes toggle */}
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls={drawerId}
          className="inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-1 rounded-md border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent transition hover:border-accent hover:bg-accent/20 sm:min-h-9 sm:w-auto"
        >
          <span>
            {expanded
              ? hasProblems
                ? 'Hide Architecture & Engineering Notes'
                : 'Hide Architecture'
              : hasProblems
                ? 'View Architecture & Engineering Notes'
                : 'View Architecture'}
          </span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Expanded node-pipeline architecture diagram + optional problems solved */}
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
            <div className="mt-3.5 space-y-5 border-t border-white/[0.08] pt-3.5">
              <div>
                <p className="mb-2 font-mono text-[10px] text-ink-muted">
                  PIPELINE ARCHITECTURE
                </p>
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

              {hasProblems && problemsSolved && (
                <div className="border-t border-white/[0.06] pt-4">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Problems Solved &amp; Roadmap
                  </p>
                  <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {problemsSolved.map((item, idx) => {
                      const isRoadmap = idx === problemsSolved.length - 1 && /roadmap|limitation/i.test(item.title);
                      return (
                        <li
                          key={item.title}
                          className={`rounded-lg border p-3.5 ${
                            isRoadmap
                              ? 'border-violet-400/35 bg-violet-950/20'
                              : 'border-white/[0.08] bg-[#0b0f17]/85'
                          }`}
                        >
                          <div className="flex items-baseline gap-2">
                            <span
                              className={`font-mono text-[10px] font-semibold ${
                                isRoadmap ? 'text-violet-300' : 'text-accent'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            <h4 className="font-display text-sm font-semibold text-ink">
                              {item.title}
                            </h4>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                            {item.description}
                          </p>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
