import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import { siteContent, type ProjectItem } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';
import { HolographicCard } from '../ui/HolographicCard';
import { ProjectDashboard } from '../ui/ProjectDashboard';

function SystemCard({ project, delay }: { project: ProjectItem; delay: number }) {
  return (
    <FadeIn delay={delay}>
      <HolographicCard threeD className="p-4 sm:p-7 md:p-9 lg:p-11">
        <article className="flex flex-col gap-5 [transform-style:preserve-3d] sm:gap-6">
          {/* Layer 1: System code, date/context & KPI badge */}
          <div className="depth-layer-1 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:gap-3 sm:text-sm">
              <span className="font-semibold tracking-wider text-accent">{project.code}</span>
              <span className="text-ink-muted">//</span>
              <span className="text-ink-secondary">{project.meta}</span>
            </div>
            <span className="rounded-md border border-emerald/35 bg-emerald/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald shadow-[0_0_20px_rgba(52,211,153,0.12)] sm:px-3 sm:text-xs">
              {project.metric}
            </span>
          </div>

          {/* Layer 2: Enlarged high-opacity 3D architectural briefing box */}
          <div className="depth-layer-2 relative rounded-2xl border border-white/[0.13] bg-[#050811]/[0.96] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_20px_40px_-15px_rgba(0,0,0,0.85)] sm:p-6 md:p-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-accent/55"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-emerald/55"
            />

            <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl md:text-3xl lg:text-[2.1rem]">
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm font-medium leading-relaxed text-accent/95 sm:mt-3 sm:text-base md:text-lg">
              {project.hook}
            </p>

            {(project.statusBadge || project.tractionPill || (project.categories && project.categories.length > 0)) && (
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                {project.statusBadge && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-violet-400/35 bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-violet-200 shadow-[0_0_18px_rgba(139,92,246,0.14)]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300" aria-hidden="true" />
                    <span>{project.statusBadge}</span>
                  </span>
                )}
                {project.tractionPill && (
                  <span className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200">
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
            )}

            {project.bullets.length > 0 && (
              <ul className="mt-4 space-y-2.5 border-t border-white/[0.08] pt-4 text-sm leading-relaxed text-slate-200 sm:mt-5 sm:pt-5 sm:text-[15.5px]">
                {project.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Layer 3: Live digital telemetry dashboard + tags + action links */}
          <div className="depth-layer-3 space-y-5">
            <ProjectDashboard project={project} />

            <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.1] bg-[#0a0f1a]/90 px-2.5 py-1 font-mono text-[11px] text-slate-200 sm:px-3 sm:text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.links.length > 0 && (
                <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto sm:gap-3">
                  {project.links.map((link) => {
                    const isLive = link.label === 'Live';
                    return (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-xs transition sm:min-h-10 sm:flex-initial sm:text-sm ${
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
          </div>
        </article>
      </HolographicCard>
    </FadeIn>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="02" label="Selected Work" title="Projects">
      <div className="mx-auto flex max-w-[1140px] flex-col gap-9 sm:gap-12">
        {siteContent.projects.map((project, idx) => (
          <SystemCard key={project.id} project={project} delay={idx * 0.04} />
        ))}
      </div>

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
