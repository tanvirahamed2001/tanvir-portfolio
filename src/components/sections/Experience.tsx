import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { siteContent, type ExperienceItem } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';
import { HolographicCard } from '../ui/HolographicCard';

function ExperienceCard({ item, idx }: { item: ExperienceItem; idx: number }) {
  const [showTech, setShowTech] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const detailsId = `experience-details-${item.id}`;

  return (
    <FadeIn delay={idx * 0.05} className="relative">
      <span
        className="absolute -left-[27px] top-6 h-3 w-3 rounded-full border-2 border-accent bg-canvas shadow-[0_0_10px_rgba(56,189,248,0.45)] sm:-left-[39px]"
        aria-hidden="true"
      />

      <HolographicCard className="p-5 sm:p-7">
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
              {!item.story && (
                <span className="rounded border border-emerald/25 bg-emerald/[0.08] px-2.5 py-0.5 font-mono text-[11px] text-emerald">
                  {item.metric}
                </span>
              )}

              <span className="rounded border border-white/10 bg-[#04060a]/80 px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-ink-secondary">
                {item.period}
              </span>

              {!item.story &&
                item.links?.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1 rounded border border-accent/30 bg-accent/10 px-3 py-0.5 font-mono text-[11px] font-medium text-accent transition hover:border-accent hover:bg-accent/20"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
            </div>
          </div>

          {item.story ? (
            <>
              <div
                className={
                  item.story.result
                    ? 'mt-5 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4'
                    : 'mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4'
                }
              >
                <div className="rounded-xl border border-white/[0.08] bg-[#0a101d]/90 p-3.5 sm:p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    The problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {item.story.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#0a101d]/90 p-3.5 sm:p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                    {item.story.result ? 'How I worked it out' : 'What I did'}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {item.story.approach}
                  </p>
                </div>

                {item.story.result && (
                  <div className="rounded-xl border border-white/[0.08] bg-[#0a101d]/90 p-3.5 sm:p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald">
                      What changed
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      {item.story.result}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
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

                {item.links?.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1 rounded border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent transition hover:border-accent hover:bg-accent/20"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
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
                    <div className="mt-4 space-y-4 rounded-xl border border-white/[0.08] bg-[#04060a]/75 p-4 sm:p-5">
                      <div>
                        <span className="rounded border border-emerald/25 bg-emerald/[0.08] px-2.5 py-0.5 font-mono text-[11px] text-emerald">
                          {item.metric}
                        </span>
                      </div>

                      <ul className="space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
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
                        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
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
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <>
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
            </>
          )}
        </article>
      </HolographicCard>
    </FadeIn>
  );
}

export function Experience() {
  return (
    <Section id="experience" index="03" label="Production Timeline" title="Engineering Experience">
      <div className="relative ml-1.5 border-l border-white/10 pl-5 sm:ml-3 sm:pl-8">
        <div className="space-y-8">
          {siteContent.experience.map((item, idx) => (
            <ExperienceCard key={item.id} item={item} idx={idx} />
          ))}
        </div>
      </div>
    </Section>
  );
}
