import { siteContent } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';

export function About() {
  const { about } = siteContent;

  return (
    <Section id="about" index="01" label="About" title="Engineering with messy real-world data">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <FadeIn className="space-y-4 text-base leading-relaxed text-ink-secondary lg:col-span-7">
          {about.paragraphs.map((paragraph, idx) => (
            <p key={idx} className="max-w-[65ch]">
              {paragraph}
            </p>
          ))}
        </FadeIn>

        <FadeIn delay={0.08} className="lg:col-span-5">
          <dl className="divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
            {about.facts.map((fact) => (
              <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </Section>
  );
}
