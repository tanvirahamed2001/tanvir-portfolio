import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { siteContent } from '../../data/content';
import { FadeIn } from '../layout/Motion';

export function ContactFooter() {
  const { contact, nav } = siteContent;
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
    <footer
      id="contact"
      className="relative z-10 mx-auto max-w-[1180px] px-6 pb-12 pt-16 sm:pt-20"
    >
      <FadeIn>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              06 // Uplink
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

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? 'Email copied to clipboard' : `Copy ${contact.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 bg-[rgba(12,16,24,0.75)] px-4 py-2 font-mono text-xs text-ink backdrop-blur-md transition hover:border-accent hover:text-accent"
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

            <a
              href={`mailto:${contact.email}`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-ink px-4 py-2 font-mono text-xs font-semibold text-canvas transition hover:bg-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/10 bg-[rgba(12,16,24,0.75)] px-3.5 py-2 font-mono text-xs text-ink transition hover:border-accent hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/10 bg-[rgba(12,16,24,0.75)] px-3.5 py-2 font-mono text-xs text-ink transition hover:border-accent hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={nav.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-accent/35 bg-accent/10 px-3.5 py-2 font-mono text-xs font-semibold text-accent transition hover:border-accent hover:bg-accent/20"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <span className="sr-only" aria-live="polite">
          {copied ? 'Email address copied to clipboard.' : ''}
        </span>
      </FadeIn>

      <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/[0.08] pt-6 font-mono text-xs text-ink-muted sm:flex-row sm:items-center">
        <p>{contact.footerLeft}</p>
        <p>{contact.footerRight}</p>
      </div>
    </footer>
  );
}
