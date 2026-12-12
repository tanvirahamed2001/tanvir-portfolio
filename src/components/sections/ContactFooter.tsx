import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { siteContent } from '../../data/content';
import { FadeIn } from '../layout/Motion';

export function ContactFooter() {
  const { contact } = siteContent;
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="stage-container relative z-10 mx-auto border-b border-white/[0.08] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <FadeIn>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              01 // Contact
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {contact.heading}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-ink-secondary sm:text-base">
              {contact.subcopy}
            </p>
            <p className="mt-2 font-mono text-xs text-ink-muted">
              {contact.locationBanner}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? 'Email copied to clipboard' : `Copy ${contact.email}`}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-[rgba(12,16,24,0.88)] px-4 py-2 font-mono text-xs text-ink transition hover:border-accent hover:text-accent sm:w-auto"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald" aria-hidden="true" />
                  <span className="text-emerald">Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Copy: {contact.email}</span>
                </>
              )}
            </button>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg bg-ink px-4 py-2 font-mono text-xs font-semibold text-canvas transition hover:bg-accent sm:flex-initial"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[rgba(12,16,24,0.88)] px-3.5 py-2 font-mono text-xs text-ink transition hover:border-accent hover:text-accent sm:flex-initial"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[rgba(12,16,24,0.88)] px-3.5 py-2 font-mono text-xs text-ink transition hover:border-accent hover:text-accent sm:flex-initial"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <span className="sr-only" aria-live="polite">
          {copied ? 'Email address copied to clipboard.' : ''}
        </span>
      </FadeIn>
    </section>
  );
}

export function SiteFooter() {
  const { contact } = siteContent;
  return (
    <footer className="stage-container relative z-10 mx-auto px-4 pb-14 pt-6 sm:px-6 sm:pb-16 lg:px-8">
      <div className="flex flex-col justify-between gap-2 font-mono text-xs text-ink-muted sm:flex-row sm:items-center">
        <p>{contact.footerLeft}</p>
        <p>{contact.footerRight}</p>
      </div>
    </footer>
  );
}
