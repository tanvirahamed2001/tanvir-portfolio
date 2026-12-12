import { GraduationCap } from 'lucide-react';
import { siteContent } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';
import { HolographicCard } from '../ui/HolographicCard';

export function About() {
  const { about, education } = siteContent;

  return (
    <Section id="about" index="05" label="Operator Profile" title="About & Education">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: bio + spoken languages */}
        <FadeIn className="lg:col-span-7">
          <HolographicCard className="h-full p-6 sm:p-8">
            <div className="space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Spoken Languages
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {about.spokenLanguages.map((lang) => (
                  <li
                    key={lang}
                    className="rounded border border-white/[0.08] bg-[#04060a]/75 px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {lang}
                  </li>
                ))}
              </ul>
            </div>
          </HolographicCard>
        </FadeIn>

        {/* Right: 3D-tilt Operator & Education card */}
        <FadeIn delay={0.08} className="lg:col-span-5">
          <HolographicCard className="h-full p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent/35 bg-accent/10 font-mono text-sm font-bold text-accent">
                  TH
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    {education.degree}
                  </h3>
                  <p className="font-mono text-xs text-ink-secondary">
                    {education.school} · {education.year}
                  </p>
                </div>
              </div>
              <GraduationCap className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            </div>

            <div className="mt-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Relevant Coursework
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {education.coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="mt-6 divide-y divide-white/[0.06] border-t border-white/[0.08] pt-4">
              {about.facts.map((fact) => (
                <div key={fact.label} className="py-2.5 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-0.5 text-xs font-medium text-ink sm:text-[13px]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {education.certifications.length > 0 && (
              <div className="mt-5 border-t border-white/[0.08] pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Certifications
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-ink-secondary">
                  {education.certifications.map((cert) => (
                    <li key={cert.name} className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-ink">{cert.name}</span>
                      <span className="text-ink-muted">· {cert.issuer}</span>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-accent hover:underline"
                        >
                          Credential ↗
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </HolographicCard>
        </FadeIn>
      </div>
    </Section>
  );
}
