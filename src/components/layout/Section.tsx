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
      className="spatial-drift relative z-10 mx-auto w-[92vw] max-w-[1380px] border-b border-white/[0.08] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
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
    </section>
  );
}
