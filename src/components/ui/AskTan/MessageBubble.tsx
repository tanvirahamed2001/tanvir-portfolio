import type { ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { AskTanMessage } from './useAskTan';

interface MessageBubbleProps {
  message: AskTanMessage;
  isActiveStreaming?: boolean;
}

function isSafeHref(raw: string): string | null {
  const trimmed = raw.trim();
  if (/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
  } catch {
    return null;
  }
  return null;
}

const INLINE_PATTERN =
  /(\*\*[^*\n]+?\*\*|`[^`\n]+?`|\[[^\]\n]+?\]\((?:https?:\/\/|mailto:)[^)\s]+?\)|https?:\/\/[^\s)<>]+|mailto:[^\s)<>]+)/g;

function renderInlineMarkdown(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  INLINE_PATTERN.lastIndex = 0;
  while ((match = INLINE_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${partIdx++}`;

    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={key}
          className="rounded border border-white/10 bg-[#04060a]/85 px-1.5 py-0.5 font-mono text-[11px] text-accent"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('[')) {
      const mdMatch = /^\[([^\]\n]+?)\]\(([^)\s]+?)\)$/.exec(token);
      const safeUrl = mdMatch ? isSafeHref(mdMatch[2]) : null;
      if (mdMatch && safeUrl) {
        nodes.push(
          <a
            key={key}
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent underline decoration-accent/45 underline-offset-2 transition hover:text-ink hover:decoration-accent"
          >
            {mdMatch[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    } else {
      // Trim trailing punctuation from bare URLs (e.g. "https://example.com.")
      const trimmedBare = token.replace(/[.,;:!?]+$/, '');
      const trailing = token.slice(trimmedBare.length);
      const safeUrl = isSafeHref(trimmedBare);
      if (safeUrl) {
        nodes.push(
          <a
            key={key}
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all font-medium text-accent underline decoration-accent/45 underline-offset-2 transition hover:text-ink hover:decoration-accent"
          >
            {trimmedBare}
          </a>,
        );
        if (trailing) nodes.push(trailing);
      } else {
        nodes.push(token);
      }
    }

    lastIndex = INLINE_PATTERN.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

type Block =
  | { type: 'paragraph'; lines: string[] }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] };

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  let current: Block | null = null;

  const flush = () => {
    if (current) {
      blocks.push(current);
      current = null;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flush();
      continue;
    }

    const bulletMatch = /^[-*]\s+(.+)$/.exec(line);
    if (bulletMatch) {
      if (current?.type !== 'ul') {
        flush();
        current = { type: 'ul', items: [] };
      }
      current.items.push(bulletMatch[1]);
      continue;
    }

    const orderedMatch = /^\d+\.\s+(.+)$/.exec(line);
    if (orderedMatch) {
      if (current?.type !== 'ol') {
        flush();
        current = { type: 'ol', items: [] };
      }
      current.items.push(orderedMatch[1]);
      continue;
    }

    if (current?.type !== 'paragraph') {
      flush();
      current = { type: 'paragraph', lines: [] };
    }
    current.lines.push(line);
  }

  flush();
  return blocks;
}

export function MessageBubble({ message, isActiveStreaming }: MessageBubbleProps) {
  const shouldReduceMotion = useReducedMotion();
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-sm bg-accent px-3.5 py-2.5 text-sm font-medium leading-relaxed text-accent-ink shadow-[0_0_20px_var(--accent-glow)]">
          {message.content}
        </div>
      </div>
    );
  }

  const showTyping = Boolean(isActiveStreaming && message.content.length === 0);
  const blocks = showTyping ? [] : parseBlocks(message.content);

  return (
    <div className="flex justify-start">
      <div
        className={`max-w-[88%] break-words rounded-2xl rounded-bl-sm border px-3.5 py-2.5 text-sm leading-relaxed ${
          message.isError
            ? 'border-amber-400/35 bg-amber-950/25 text-amber-100'
            : 'border-white/[0.08] bg-surface text-ink-secondary'
        }`}
      >
        {showTyping ? (
          shouldReduceMotion ? (
            <span className="font-mono text-xs text-accent">THINKING...</span>
          ) : (
            <div className="flex items-center gap-1.5 py-1" aria-label="AskTan is typing">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent [animation-delay:300ms]" />
            </div>
          )
        ) : (
          <div className="space-y-2 text-ink/90">
            {blocks.map((block, bIdx) => {
              if (block.type === 'ul') {
                return (
                  <ul key={bIdx} className="list-disc space-y-1 pl-4">
                    {block.items.map((item, iIdx) => (
                      <li key={iIdx}>{renderInlineMarkdown(item, `ul-${bIdx}-${iIdx}`)}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === 'ol') {
                return (
                  <ol key={bIdx} className="list-decimal space-y-1 pl-4">
                    {block.items.map((item, iIdx) => (
                      <li key={iIdx}>{renderInlineMarkdown(item, `ol-${bIdx}-${iIdx}`)}</li>
                    ))}
                  </ol>
                );
              }
              return (
                <p key={bIdx} className="space-y-1">
                  {block.lines.map((line, lIdx) => (
                    <span key={lIdx} className={lIdx > 0 ? 'block' : undefined}>
                      {renderInlineMarkdown(line, `p-${bIdx}-${lIdx}`)}
                    </span>
                  ))}
                </p>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
