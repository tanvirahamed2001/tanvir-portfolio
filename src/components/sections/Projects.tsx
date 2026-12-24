import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp, Code2, ExternalLink } from 'lucide-react';
import { siteContent, type ProjectItem } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';
import { HolographicCard } from '../ui/HolographicCard';
import { DemoReelSection, ProjectDashboard } from '../ui/ProjectDashboard';

function SystemCard({
  project,
  delay,
  compact = false,
}: {
  project: ProjectItem;
  delay: number;
  compact?: boolean;
}) {
  const [showTech, setShowTech] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const detailsId = `technical-details-${project.id}`;
  const hasResult = Boolean(project.story.result);

  return (
    <FadeIn delay={delay} className={compact ? 'h-full' : undefined}>
      <HolographicCard
        threeD
        className={
          compact
            ? 'flex h-full flex-col p-4 sm:p-6'
            : 'p-4 sm:p-7 md:p-9 lg:p-11'
        }
      >
        <article className="flex h-full flex-col gap-4 [transform-style:preserve-3d] sm:gap-5">
          {/* 1. Title & Date + 2. Hook */}
          <div className="depth-layer-1 flex flex-col gap-1.5 sm:gap-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3
                className={
                  compact
                    ? 'font-display text-lg font-bold tracking-tight text-ink sm:text-xl'
                    : 'font-display text-xl font-bold tracking-tight text-ink sm:text-2xl md:text-3xl lg:text-[2rem]'
                }
              >
                {project.title}
              </h3>
              <span className="min-w-0 break-words font-mono text-[11px] text-ink-secondary sm:text-xs">
                {project.meta}
              </span>
            </div>
            <p
              className={
                compact
                  ? 'text-sm font-medium leading-relaxed text-accent/95 sm:text-[15px]'
                  : 'text-sm font-medium leading-relaxed text-accent/95 sm:text-base md:text-lg'
              }
            >
              {project.hook}
            </p>
          </div>

          {/* 3. Plain-language story blocks (3 for full cards, 2 for compact cards) */}
          <div
            className={`depth-layer-2 relative flex-1 rounded-2xl border border-white/[0.13] bg-[#050811]/[0.96] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_20px_40px_-15px_rgba(0,0,0,0.85)] ${
              compact ? 'p-3.5 sm:p-4' : 'p-4 sm:p-6'
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-accent/55"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-emerald/55"
            />

            <div
              className={
                hasResult
                  ? 'grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4'
                  : 'grid grid-cols-1 gap-3'
              }
            >
              <div className="rounded-xl border border-white/[0.08] bg-[#0a101d]/90 p-3.5 sm:p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  The problem
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {project.story.problem}
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#0a101d]/90 p-3.5 sm:p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                  {hasResult ? 'How I worked it out' : 'What I did'}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {project.story.approach}
                </p>
              </div>

              {hasResult && (
                <div className="rounded-xl border border-white/[0.08] bg-[#0a101d]/90 p-3.5 sm:p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald">
                    What changed
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {project.story.result}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Football-Vision demo video stays visible outside the toggle */}
          {project.demos && project.demos.length > 0 && (
            <div className="depth-layer-3">
              <DemoReelSection demos={project.demos} />
            </div>
          )}

          {/* Links + Closed Technical details toggle */}
          <div className="depth-layer-3 mt-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={() => setShowTech((prev) => !prev)}
                aria-expanded={showTech}
                aria-controls={detailsId}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/15 bg-[#04060a]/85 px-4 py-2 font-mono text-xs font-medium text-ink transition hover:border-accent/60 hover:text-accent sm:min-h-10"
              >
                <span>Technical details</span>
                {showTech ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              {project.links.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  {project.links.map((link) => {
                    const isLive = link.label === 'Live';
                    return (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-4 py-2 font-mono text-xs transition sm:min-h-10 sm:text-sm ${
                          isLive
                            ? 'bg-accent font-semibold text-accent-ink shadow-[0_0_20px_rgba(56,189,248,0.25)] hover:brightness-110'
                            : 'border border-white/15 bg-[#04060a]/85 text-ink hover:border-accent/60 hover:text-accent'
                        }`}
                      >
                        {isLive ? (
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{link.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <AnimatePresence initial={false}>
              {showTech && (
                <motion.div
                  id={detailsId}
                  initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 space-y-5 rounded-xl border border-white/[0.08] bg-[#04060a]/75 p-4 sm:p-5">
                    {/* Technical title (when moved off card face), internal code, metric, status, traction, categories */}
                    <div className="space-y-2">
                      {project.technicalTitle && (
                        <p className="font-mono text-xs font-semibold text-ink">
                          {project.technicalTitle}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold tracking-wider text-accent">
                          {project.code}
                        </span>
                        <span className="rounded-md border border-emerald/35 bg-emerald/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald">
                          {project.metric}
                        </span>
                        {project.statusBadge && (
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-violet-400/35 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-violet-200">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300" aria-hidden="true" />
                            <span>{project.statusBadge}</span>
                          </span>
                        )}
                        {project.tractionPill && (
                          <span className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-200">
                            {project.tractionPill}
                          </span>
                        )}
                        {project.categories?.map((category) => (
                          <span
                            key={category}
                            className="inline-flex items-center rounded-md border border-accent/20 bg-accent/[0.06] px-2 py-0.5 font-mono text-[10px] text-accent/90"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Existing technical bullets */}
                    {project.bullets.length > 0 && (
                      <ul className="space-y-2.5 border-t border-white/[0.08] pt-4 text-sm leading-relaxed text-slate-200">
                        {project.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex gap-3">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech stack tags */}
                    {project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 sm:gap-2" aria-label="Technologies used">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.1] bg-[#0a0f1a]/90 px-2.5 py-1 font-mono text-[11px] text-slate-200 sm:px-3 sm:text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Dashboard KPIs, pipeline nodes & problems solved (without duplicating demos) */}
                    <ProjectDashboard project={project} hideDemos />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </article>
      </HolographicCard>
    </FadeIn>
  );
}

export function Projects() {
  const fullStories = siteContent.projects.filter((project) => Boolean(project.story.result));
  const shortStories = siteContent.projects.filter((project) => !project.story.result);

  return (
    <Section id="projects" index="02" label="Selected Work" title="Projects">
      <div className="mx-auto flex max-w-[1140px] flex-col gap-9 sm:gap-12">
        {fullStories.map((project, idx) => (
          <SystemCard key={project.id} project={project} delay={idx * 0.04} />
        ))}
      </div>

      {shortStories.length > 0 && (
        <div className="mx-auto mt-9 grid max-w-[1140px] grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-2">
          {shortStories.map((project, idx) => (
            <SystemCard
              key={project.id}
              project={project}
              delay={(fullStories.length + idx) * 0.04}
              compact
            />
          ))}
        </div>
      )}

      <FadeIn delay={0.1}>
        <div className="mx-auto mt-10 flex max-w-[1140px] justify-end">
          <a
            href={siteContent.moreOnGithub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 font-mono text-sm font-medium text-accent transition hover:underline"
          >
            <span>More on GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </FadeIn>
    </Section>
  );
}
