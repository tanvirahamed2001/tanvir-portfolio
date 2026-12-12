import type { ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

interface StarButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function StarButton({ href, children, className = '' }: StarButtonProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <a
      href={href}
      className={`group relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-lg p-[1.5px] font-mono text-xs font-semibold transition hover:shadow-[0_0_24px_rgba(56,189,248,0.28)] sm:text-sm ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[-120%] ${
          shouldReduceMotion
            ? 'bg-[#38bdf8]/40'
            : 'animate-star-spin bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#38bdf8_16%,#eef2f7_22%,transparent_34%,transparent_100%)]'
        }`}
      />
      <span className="relative z-10 inline-flex h-full w-full items-center gap-2 rounded-[6.5px] bg-[#070b12] px-5 py-2.5 text-ink transition group-hover:bg-[#0b1220] group-hover:text-accent">
        {children}
      </span>
    </a>
  );
}
