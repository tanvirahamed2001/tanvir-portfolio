import type { ReactNode } from 'react';

interface HolographicCardProps {
  children: ReactNode;
  className?: string;
  threeD?: boolean;
}

export function HolographicCard({
  children,
  className = '',
  threeD = false,
}: HolographicCardProps) {
  if (threeD) {
    return (
      <div
        className={`sys-card sys-card-3d rounded-[18px] border border-white/[0.12] bg-[rgba(7,11,18,0.94)] backdrop-blur-xl hover:border-[rgba(56,189,248,0.5)] ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18px]"
        >
          <div className="sys-card-glare absolute inset-0" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
        </div>
        <div className="relative z-10 flex h-full w-full flex-col [transform-style:preserve-3d]">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`sys-card rounded-[14px] border border-white/[0.08] bg-[rgba(9,13,21,0.86)] backdrop-blur-md hover:border-[rgba(56,189,248,0.45)] ${className}`}
    >
      <div className="relative z-10 flex h-full w-full flex-col">{children}</div>
    </div>
  );
}
