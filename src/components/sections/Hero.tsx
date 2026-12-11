import { ArrowDownRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { siteContent } from '../../data/content';
import { FadeIn } from '../layout/Motion';

export function Hero() {
  const { hero } = siteContent;

  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24"
    >
      <div className="hero-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl">
        <FadeIn>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-3.5 py-1.5 font-mono text-xs text-ink-secondary">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{hero.location}</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.05}>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {hero.name}
          </h1>
          <p className="mt-3 font-mono text-base font-medium text-accent sm:text-lg">
            {hero.title}
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {hero.tagline}
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:brightness-110"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={hero.resumeCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-surface px-5 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50 hover:bg-surface-hover"
            >
              <Download className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{hero.resumeCta.label}</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={hero.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-surface text-ink-secondary transition hover:border-accent/50 hover:text-accent"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={hero.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-surface text-ink-secondary transition hover:border-accent/50 hover:text-accent"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
