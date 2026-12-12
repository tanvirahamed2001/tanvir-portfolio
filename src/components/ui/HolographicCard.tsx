import type { ReactNode } from 'react';

interface HolographicCardProps {
  children: ReactNode;
  className?: string;
}

export function HolographicCard({ children, className = '' }: HolographicCardProps) {
  return (
    <div
      className={`sys-card rounded-[14px] border border-white/[0.08] bg-[rgba(12,16,24,0.72)] backdrop-blur-md hover:border-[rgba(56,189,248,0.45)] ${className}`}
    >
      <div className="relative z-10 flex h-full w-full flex-col">{children}</div>
    </div>
  );
}
