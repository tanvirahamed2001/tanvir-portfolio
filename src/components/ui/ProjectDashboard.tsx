import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import type { ProjectItem } from '../../data/content';

interface ProjectDashboardProps {
  project: ProjectItem;
}

export function ProjectDashboard({ project }: ProjectDashboardProps) {
  const { dashboard, id } = project;
  const shouldReduceMotion = useReducedMotion();
  const drawerId = `architecture-${id}`;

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

      {/* Architecture toggle */}
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls={drawerId}
          className="inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-1 rounded-md border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent transition hover:border-accent hover:bg-accent/20 sm:min-h-9 sm:w-auto"
        >
          <span>{expanded ? 'Hide Architecture' : 'View Architecture'}</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Expanded node-pipeline architecture diagram */}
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
            <div className="mt-3.5 border-t border-white/[0.08] pt-3.5">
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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
