import { GraduationCap } from 'lucide-react';
import { siteContent } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';

export function Education() {
  const { education } = siteContent;

  return (
    <Section id="education" index="05" label="Education" title="Academic background">
      <FadeIn>
        <div className="rounded-xl border border-white/[0.08] bg-surface p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">{education.degree}</h3>
                <p className="text-sm text-ink-secondary">{education.school}</p>
              </div>
            </div>

            <span className="w-fit rounded-md border border-white/10 bg-canvas px-3 py-1 font-mono text-xs tabular-nums text-accent">
              {education.year}
            </span>
          </div>

          <div className="mt-6 border-t border-white/[0.06] pt-5">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Relevant coursework
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <li
                  key={course}
                  className="rounded-md border border-white/[0.08] bg-canvas px-3 py-1 font-mono text-xs text-ink-secondary"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>

          {education.certifications.length > 0 && (
            <div className="mt-6 border-t border-white/[0.06] pt-5">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Certifications
              </p>
              <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                {education.certifications.map((cert) => (
                  <li key={cert.name} className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-ink">{cert.name}</span>
                    <span className="text-ink-muted">· {cert.issuer}</span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-accent hover:underline"
                      >
                        Credential ↗
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </FadeIn>
    </Section>
  );
}
