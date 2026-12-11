import { siteContent } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';

export function Skills() {
  return (
    <Section id="skills" index="04" label="Skills" title="Technical toolkit">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {siteContent.skills.map((group, idx) => (
          <FadeIn key={group.category} delay={idx * 0.04}>
            <div className="h-full rounded-xl border border-white/[0.08] bg-surface p-5">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-white/[0.08] bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
