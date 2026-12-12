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
      className="relative z-10 mx-auto max-w-[1180px] border-b border-white/[0.08] px-6 py-20 sm:py-24"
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
