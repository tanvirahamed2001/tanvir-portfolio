import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type RefObject } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUp, RotateCcw, Sparkles, X } from 'lucide-react';
import { siteContent } from '../../../data/content';
import { MessageBubble } from './MessageBubble';
import { SUGGESTED_PROMPTS, useAskTan } from './useAskTan';

interface AskTanPanelProps {
  open: boolean;
  onClose: () => void;
  launcherRef: RefObject<HTMLButtonElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function AskTanPanel({ open, onClose, launcherRef }: AskTanPanelProps) {
  const {
    messages,
    isLoading,
    isStreaming,
    hasUserMessages,
    sendMessage,
    clearMessages,
  } = useAskTan();

  const [draft, setDraft] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const panelRef = useRef<HTMLElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Manage focus entry and restoration on close
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const timer = window.setTimeout(() => {
        textareaRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      launcherRef.current?.focus();
    }
  }, [open, launcherRef]);

  // Trap focus inside open panel and close on Escape
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !panelRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !panelRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  // Auto-scroll message log on new message or streamed tokens
  useEffect(() => {
    if (!open) return;
    logEndRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'end',
    });
  }, [messages, open, shouldReduceMotion]);

  // Auto-resize textarea up to 112px cleanly
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [draft, open]);

  if (!open) return null;

  const submitCurrentDraft = () => {
    const text = draft.trim();
    if (!text || isLoading) return;
    setDraft('');
    void sendMessage(text);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitCurrentDraft();
  };

  const handleTextareaKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitCurrentDraft();
    }
  };

  return (
    <section
      id="asktan-panel"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="asktan-title"
      className="fixed inset-0 z-[110] flex h-[100dvh] w-full flex-col overflow-hidden bg-[#060a12]/98 backdrop-blur-xl sm:inset-auto sm:bottom-20 sm:right-6 sm:h-[560px] sm:max-h-[calc(100dvh-6.5rem)] sm:w-[380px] sm:rounded-2xl sm:border sm:border-accent/30 sm:bg-[#070b14]/95 sm:shadow-[0_24px_80px_rgba(0,0,0,0.78),0_0_36px_rgba(56,189,248,0.16)]"
    >
      {/* Header */}
      <header className="flex shrink-0 touch-none items-center justify-between border-b border-white/[0.08] bg-[#04060a]/80 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="status-dot shrink-0" aria-hidden="true" />
          <div className="min-w-0">
            <h2
              id="asktan-title"
              className="flex items-center gap-1.5 truncate font-mono text-xs font-semibold tracking-wide text-ink"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
              <span>AskTan</span>
              <span className="text-ink-muted">//</span>
              <span className="truncate font-normal text-ink-secondary">Ask about Tanvir</span>
            </h2>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {hasUserMessages && (
            <button
              type="button"
              onClick={clearMessages}
              aria-label="Reset conversation"
              title="Reset conversation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-ink-secondary transition hover:border-white/10 hover:bg-white/[0.04] hover:text-ink"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AskTan"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-surface text-ink-secondary transition hover:border-accent/50 hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Scrollable Message Log + Suggested Prompts */}
      <div
        role="log"
        aria-live="polite"
        aria-relevant="additions text"
        className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
      >
        {messages.map((msg, idx) => {
          const isLastAssistant =
            idx === messages.length - 1 && msg.role === 'assistant';
          return (
            <MessageBubble
              key={msg.id}
              message={msg}
              isActiveStreaming={isLastAssistant && isStreaming}
            />
          );
        })}

        {!hasUserMessages && (
          <div className="pt-1">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Suggested Prompts
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendMessage(prompt)}
                  className="rounded-lg border border-accent/25 bg-accent/[0.08] px-2.5 py-1.5 text-left font-mono text-[11px] text-accent transition hover:border-accent hover:bg-accent/15 disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={logEndRef} />
      </div>

      {/* Composer + Disclaimer Footer */}
      <div className="shrink-0 touch-none border-t border-white/[0.08] bg-[#04060a]/85 px-3.5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <textarea
            ref={textareaRef}
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleTextareaKeyDown}
            maxLength={1000}
            placeholder="Ask about Tanvir's work..."
            aria-label="Ask AskTan a question"
            className="max-h-28 min-h-11 flex-1 resize-none overflow-y-auto rounded-xl border border-white/10 bg-surface px-3 py-2.5 text-[16px] leading-snug text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            disabled={isLoading || draft.trim().length === 0}
            aria-label="Send message"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-ink shadow-[0_0_18px_var(--accent-glow)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        {draft.length > 800 && (
          <p className="mt-1.5 text-right font-mono text-[10px] text-ink-muted">
            {draft.length}/1000
          </p>
        )}

        <p className="mt-2 text-center font-mono text-[10px] leading-relaxed text-ink-muted">
          AskTan answers from Tanvir&apos;s portfolio and can make mistakes.{' '}
          <a
            href={`mailto:${siteContent.contact.email}`}
            className="text-ink-secondary underline decoration-white/25 underline-offset-2 transition hover:text-accent"
          >
            Email him
          </a>{' '}
          to confirm details.
        </p>
      </div>
    </section>
  );
}
