import { ArrowUpRight } from 'lucide-react';
import { siteContent } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';

export function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="Where I've built">
      <div className="relative ml-2 border-l border-white/10 pl-6 sm:ml-3 sm:pl-8">
        <div className="space-y-10">
          {siteContent.experience.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.05} className="relative">
              <span
                className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-canvas sm:-left-[39px]"
                aria-hidden="true"
              />

              <article className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{item.role}</h3>
                    <p className="mt-0.5 text-sm font-medium text-accent">
                      {item.company}
                      {item.location ? (
                        <span className="text-ink-muted"> · {item.location}</span>
                      ) : null}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-white/10 bg-canvas px-2.5 py-1 font-mono text-xs tabular-nums text-ink-secondary">
                      {item.period}
                    </span>

                    {item.links?.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-8 items-center gap-1 rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-xs font-medium text-accent transition hover:border-accent hover:bg-accent/20"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {item.tags.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded border border-white/[0.08] bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
}
