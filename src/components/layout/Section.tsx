import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { FadeIn } from './Motion';

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, index, label, title, children }: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 22,
    mass: 0.28,
  });

  const scale = useTransform(smoothProgress, [0, 0.18, 0.84, 1], [0.85, 1.0, 1.0, 0.88]);
  const opacity = useTransform(smoothProgress, [0, 0.18, 0.84, 1], [0.28, 1, 1, 0.35]);
  const y = useTransform(smoothProgress, [0, 0.18, 0.84, 1], [36, 0, 0, -28]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="relative z-10 mx-auto max-w-[1180px] border-b border-white/[0.08] px-6 py-20 sm:py-24"
    >
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { scale, opacity, y, willChange: 'transform, opacity' }
        }
      >
        <FadeIn>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
                {index} // {label}
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-[2rem]">
                {title}
              </h2>
            </div>
          </div>
        </FadeIn>
        {children}
      </motion.div>
    </section>
  );
}
