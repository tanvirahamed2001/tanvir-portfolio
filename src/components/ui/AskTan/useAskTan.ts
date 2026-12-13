import { useCallback, useEffect, useRef, useState } from 'react';

export interface AskTanMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
}

export const WELCOME_MESSAGE: AskTanMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi! I'm AskTan. Ask me about Tanvir's projects, experience, or tech stack.",
};

export const SUGGESTED_PROMPTS: string[] = [
  "What's his tech stack?",
  'Tell me about FlareWatch',
  'What did he do at Extern?',
  'Is he open to relocation?',
  'How can I contact him?',
];

const MAX_HISTORY_MESSAGES = 10;
const MAX_INPUT_CHARS = 1000;

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function useAskTan() {
  const [messages, setMessages] = useState<AskTanMessage[]>([WELCOME_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);

  const messagesRef = useRef<AskTanMessage[]>(messages);
  messagesRef.current = messages;

  const isBusyRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const updateMessage = useCallback(
    (id: string, updater: (msg: AskTanMessage) => AskTanMessage) => {
      setMessages((prev) => prev.map((m) => (m.id === id ? updater(m) : m)));
    },
    [],
  );

  const clearMessages = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    isBusyRef.current = false;
    setIsLoading(false);
    setIsStreaming(false);
    setMessages([WELCOME_MESSAGE]);
  }, []);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isBusyRef.current) return;

      if (trimmed.length > MAX_INPUT_CHARS) {
        setMessages((prev) => [
          ...prev,
          {
            id: makeId('err'),
            role: 'assistant',
            content: `Please keep your question under ${MAX_INPUT_CHARS} characters.`,
            isError: true,
          },
        ]);
        return;
      }

      const userMsg: AskTanMessage = {
        id: makeId('user'),
        role: 'user',
        content: trimmed,
      };
      const assistantId = makeId('ast');
      const placeholderMsg: AskTanMessage = {
        id: assistantId,
        role: 'assistant',
        content: '',
      };

      const historyPayload = messagesRef.current
        .filter((m) => m.id !== WELCOME_MESSAGE.id && !m.isError && m.content.trim().length > 0)
        .concat(userMsg)
        .slice(-MAX_HISTORY_MESSAGES)
        .map((m) => ({ role: m.role, content: m.content }));

      setMessages((prev) => [...prev, userMsg, placeholderMsg]);
      isBusyRef.current = true;
      setIsLoading(true);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: historyPayload }),
          signal: controller.signal,
        });

        const contentType = res.headers.get('content-type') || '';

        if (!res.ok) {
          let errMsg =
            'AskTan is temporarily unavailable. Please try again or email Tanvir at ahmtanvir02@gmail.com.';
          try {
            const errJson = (await res.json()) as { error?: unknown };
            if (typeof errJson.error === 'string' && errJson.error.trim()) {
              errMsg = errJson.error.trim();
            }
          } catch {
            // Keep default friendly fallback
          }
          updateMessage(assistantId, (m) => ({
            ...m,
            content: errMsg,
            isError: true,
          }));
          return;
        }

        if (contentType.includes('text/event-stream') && res.body) {
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';
          let receivedAnyText = false;

          const handleSseLine = (line: string) => {
            const clean = line.trim();
            if (!clean || !clean.startsWith('data:')) return;
            const jsonText = clean.slice(5).trim();
            if (!jsonText) return;

            try {
              const payload = JSON.parse(jsonText) as {
                delta?: unknown;
                error?: unknown;
                done?: unknown;
              };
              if (typeof payload.delta === 'string' && payload.delta.length > 0) {
                receivedAnyText = true;
                updateMessage(assistantId, (m) => ({
                  ...m,
                  content: m.content + payload.delta,
                }));
              } else if (typeof payload.error === 'string' && payload.error.trim()) {
                updateMessage(assistantId, (m) => ({
                  ...m,
                  content: m.content || payload.error!.toString(),
                  isError: !m.content,
                }));
              }
            } catch {
              // Ignore non-JSON frames
            }
          };

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split(/\r?\n/);
            buffer = lines.pop() ?? '';
            for (const line of lines) {
              handleSseLine(line);
            }
          }

          if (buffer.trim()) {
            handleSseLine(buffer);
          }

          if (!receivedAnyText) {
            updateMessage(assistantId, (m) =>
              m.content
                ? m
                : {
                    ...m,
                    content:
                      "I didn't receive a response. Please try asking again or email Tanvir at ahmtanvir02@gmail.com.",
                    isError: true,
                  },
            );
          }
          return;
        }

        const data = (await res.json()) as { reply?: unknown; error?: unknown };
        if (typeof data.reply === 'string' && data.reply.trim()) {
          updateMessage(assistantId, (m) => ({ ...m, content: data.reply!.toString() }));
        } else {
          updateMessage(assistantId, (m) => ({
            ...m,
            content:
              typeof data.error === 'string' && data.error.trim()
                ? data.error.trim()
                : 'No response returned. Please email Tanvir at ahmtanvir02@gmail.com.',
            isError: true,
          }));
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
        updateMessage(assistantId, (m) => ({
          ...m,
          content:
            'Network error while reaching AskTan. Please try again or email Tanvir at ahmtanvir02@gmail.com.',
          isError: true,
        }));
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
        isBusyRef.current = false;
        setIsLoading(false);
        setIsStreaming(false);
      }
    },
    [updateMessage],
  );

  const hasUserMessages = messages.some((m) => m.role === 'user');

  return {
    messages,
    isLoading,
    isStreaming,
    hasUserMessages,
    sendMessage,
    clearMessages,
  };
}
