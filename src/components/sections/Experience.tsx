import { ArrowUpRight } from 'lucide-react';
import { siteContent } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';
import { HolographicCard } from '../ui/HolographicCard';

export function Experience() {
  return (
    <Section id="experience" index="03" label="Production Timeline" title="Engineering Experience">
      <div className="relative ml-2 border-l border-white/10 pl-6 sm:ml-3 sm:pl-8">
        <div className="space-y-8">
          {siteContent.experience.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.05} className="relative">
              <span
                className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-accent bg-canvas shadow-[0_0_10px_rgba(56,189,248,0.45)] sm:-left-[39px]"
                aria-hidden="true"
              />

              <HolographicCard className="p-6 sm:p-7">
                <article>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-accent sm:text-[13px]">
                        {item.company}
                        {item.location ? (
                          <span className="text-ink-muted"> · {item.location}</span>
                        ) : null}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded border border-emerald/25 bg-emerald/[0.08] px-2.5 py-0.5 font-mono text-[11px] text-emerald">
                        {item.metric}
                      </span>

                      <span className="rounded border border-white/10 bg-[#04060a]/80 px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-ink-secondary">
                        {item.period}
                      </span>

                      {item.links?.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-7 items-center gap-1 rounded border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent transition hover:border-accent hover:bg-accent/20"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {item.tags.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </HolographicCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
}
