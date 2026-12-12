import { motion, useReducedMotion } from 'framer-motion';
import { siteContent } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';

export function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section id="stack" index="04" label="Technical Surface" title="Engineering Stack">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {siteContent.skills.map((group, idx) => (
          <FadeIn key={group.category} delay={idx * 0.04}>
            <div className="h-full rounded-xl border border-white/[0.08] bg-white/[0.015] p-6 backdrop-blur-sm transition hover:border-accent/35">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                {group.category}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <motion.li
                    key={item}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { scale: 1.06, y: -1, transition: { type: 'spring', stiffness: 350, damping: 16 } }
                    }
                    className="rounded border border-white/[0.08] bg-[#0b0f17]/90 px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
