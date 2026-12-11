import type { ReactNode } from 'react';
import { FadeIn } from './Motion';

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, index, label, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className="mx-auto max-w-5xl border-t border-white/[0.06] px-5 py-16 sm:px-8 sm:py-24"
    >
      <FadeIn>
        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {index} / {label}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {title}
          </h2>
        </div>
      </FadeIn>
      {children}
    </section>
  );
}
