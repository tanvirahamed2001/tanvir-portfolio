import { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  fallbackCode: string;
  fallbackLabel: string;
  className?: string;
  imgClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-video',
  fit = 'cover',
  fallbackCode,
  fallbackLabel,
  className = '',
  imgClassName = '',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#060a12] ${aspectClass} ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(56,189,248,0.12),transparent_70%)] p-4 text-center">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
            {fallbackCode}
          </span>
          <span className="mt-1 font-display text-sm font-semibold text-ink">
            {fallbackLabel}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full transition-transform duration-500 ${
            fit === 'contain' ? 'object-contain p-4' : 'object-cover'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
