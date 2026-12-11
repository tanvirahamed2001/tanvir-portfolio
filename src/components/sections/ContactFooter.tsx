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
    <footer
      id="contact"
      className="mx-auto max-w-5xl border-t border-white/[0.06] px-5 pb-12 pt-16 sm:px-8 sm:pt-24"
    >
      <FadeIn>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
          06 / Contact
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {contact.heading}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
          {contact.subcopy}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-mono text-sm font-semibold text-accent-ink transition hover:brightness-110"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{contact.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-surface px-4 py-2.5 font-mono text-xs font-medium text-ink transition hover:border-accent/50 hover:text-accent"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="text-accent">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy email</span>
              </>
            )}
          </button>

          <span className="sr-only" aria-live="polite">
            {copied ? 'Email address copied to clipboard.' : ''}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 font-mono text-sm text-ink-secondary transition hover:text-accent"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 font-mono text-sm text-ink-secondary transition hover:text-accent"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </FadeIn>

      <div className="mt-16 border-t border-white/[0.06] pt-6 font-mono text-xs text-ink-muted">
        <p>{contact.footer}</p>
      </div>
    </footer>
  );
}
