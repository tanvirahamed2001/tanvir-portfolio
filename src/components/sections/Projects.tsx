import { ArrowRight, Code2, ExternalLink } from 'lucide-react';
import { siteContent, type ProjectItem } from '../../data/content';
import { FadeIn, HoverCard } from '../layout/Motion';
import { Section } from '../layout/Section';

function ProjectCard({ project, delay }: { project: ProjectItem; delay: number }) {
  const isFeatured = project.featured;

  return (
    <FadeIn delay={delay} className="h-full">
      <HoverCard className="h-full">
        <article
          className={`flex h-full flex-col justify-between rounded-xl border bg-surface transition hover:border-accent/40 hover:bg-surface-hover ${
            isFeatured
              ? 'border-white/[0.12] p-6 sm:p-8'
              : 'border-white/[0.08] p-5 sm:p-6'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-ink-muted">{project.meta}</span>
              {isFeatured && (
                <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                  Featured
                </span>
              )}
            </div>

            <h3
              className={`mt-2.5 font-semibold tracking-tight text-ink ${
                isFeatured ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
              }`}
            >
              {project.title}
            </h3>

            <p className="mt-2 font-mono text-xs leading-relaxed text-accent sm:text-sm">
              {project.hook}
            </p>

            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
              {project.bullets.map((bullet, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-white/[0.06] pt-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Project stack">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded border border-white/[0.08] bg-canvas px-2 py-0.5 font-mono text-xs text-ink-secondary"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {project.links.map((link) => {
                const isLive = link.label === 'Live';
                return (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-medium transition ${
                      isLive
                        ? 'bg-accent text-accent-ink hover:brightness-110'
                        : 'border border-white/15 bg-canvas text-ink hover:border-accent/50 hover:text-accent'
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
          </div>
        </article>
      </HoverCard>
    </FadeIn>
  );
}

export function Projects() {
  const featuredProjects = siteContent.projects.filter((project) => project.featured);
  const regularProjects = siteContent.projects.filter((project) => !project.featured);

  return (
    <Section id="projects" index="03" label="Projects" title="Featured engineering work">
      {/* First two large featured cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {featuredProjects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} delay={idx * 0.05} />
        ))}
      </div>

      {/* Responsive grid for remaining projects */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        {regularProjects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} delay={idx * 0.04} />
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
            <span>{siteContent.moreOnGithub.label.replace(' →', '')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </FadeIn>
    </Section>
  );
}
