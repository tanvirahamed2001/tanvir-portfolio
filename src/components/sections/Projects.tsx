import { useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import { siteContent, type ProjectItem } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';
import { HolographicCard } from '../ui/HolographicCard';

function SystemCard({ project, delay }: { project: ProjectItem; delay: number }) {
  const [specOpen, setSpecOpen] = useState(false);
  const drawerId = `spec-${project.id}`;

  return (
    <FadeIn delay={delay} className="h-full">
      <HolographicCard className="h-full p-6 sm:p-7">
        <article className="flex h-full flex-col justify-between">
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-secondary">
              <span>{project.code}</span>
              <span className="rounded border border-emerald/25 bg-emerald/[0.08] px-2 py-0.5 text-[11px] text-emerald">
                {project.metric}
              </span>
            </div>

            <p className="font-mono text-[11px] text-ink-muted">{project.meta}</p>

            <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-ink sm:text-[1.35rem]">
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
              {project.hook}
            </p>

            {specOpen && (
              <div
                id={drawerId}
                className="mt-4 rounded-lg border border-white/[0.08] bg-[#04060a]/75 p-3.5 font-mono text-xs leading-relaxed text-slate-300"
              >
                <ul className="space-y-2">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-accent" aria-hidden="true">
                        &bull;
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.links.map((link) => {
                const isLive = link.label === 'Live';
                return (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-xs transition ${
                      isLive
                        ? 'bg-accent text-accent-ink font-semibold hover:brightness-110'
                        : 'border border-white/10 bg-[#04060a]/70 text-ink hover:border-accent/50 hover:text-accent'
                    }`}
                  >
                    {isLive ? (
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Code2 className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span>{link.label}</span>
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => setSpecOpen((prev) => !prev)}
                aria-expanded={specOpen}
                aria-controls={drawerId}
                className="font-mono text-xs text-accent transition hover:underline"
              >
                {specOpen ? '− Hide Spec' : '+ Architecture'}
              </button>
            </div>
          </div>
        </article>
      </HolographicCard>
    </FadeIn>
  );
}

export function Projects() {
  return (
    <Section id="systems" index="01" label="Production & Research" title="Selected Systems">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {siteContent.projects.map((project, idx) => (
          <SystemCard key={project.id} project={project} delay={idx * 0.04} />
        ))}
      </div>

      <FadeIn delay={0.1}>
        <div className="mt-8 flex justify-end">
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
