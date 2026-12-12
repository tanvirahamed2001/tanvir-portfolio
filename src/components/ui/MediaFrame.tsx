import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export interface MediaVideoSource {
  src: string;
  type: string;
}

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  fallbackCode: string;
  fallbackLabel: string;
  className?: string;
  imgClassName?: string;
  videoSources?: MediaVideoSource[];
  backdropClassName?: string;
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
  videoSources,
  backdropClassName = '',
}: MediaFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  const showVideo = Boolean(
    videoSources && videoSources.length > 0 && !videoFailed && !shouldReduceMotion,
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!showVideo || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [showVideo]);

  const hasExplicitWidth =
    /(?:^|\s)w-\S+/.test(aspectClass) || /(?:^|\s)w-\S+/.test(className);
  const widthClass = hasExplicitWidth ? '' : 'w-full';

  return (
    <div
      className={`relative ${widthClass} overflow-hidden rounded-xl border border-white/[0.08] bg-[#060a12] ${aspectClass} ${className}`}
    >
      {backdropClassName && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${backdropClassName}`}
        />
      )}

      {showVideo ? (
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          preload="metadata"
          poster={src}
          aria-label={alt}
          src={videoSources?.length === 1 ? videoSources[0]?.src : undefined}
          onError={() => setVideoFailed(true)}
          className={`relative z-10 h-full w-full ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          } ${imgClassName}`}
        >
          {videoSources && videoSources.length > 1
            ? videoSources.map((source) => (
                <source key={source.src} src={source.src} type={source.type} />
              ))
            : null}
        </video>
      ) : imgFailed ? (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(56,189,248,0.12),transparent_70%)] p-4 text-center">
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
          onError={() => setImgFailed(true)}
          className={`relative z-10 h-full w-full transition-transform duration-500 ${
            fit === 'contain' ? 'object-contain p-4' : 'object-cover'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
