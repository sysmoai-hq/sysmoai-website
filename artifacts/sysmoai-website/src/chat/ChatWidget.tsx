import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Link } from 'wouter';
import { EMAIL } from '@/lib/config';
import { eraseChat, MAX_TEXT, replyParts, sendMessage } from './client';

/**
 * Chat with the SYSmoAI AI adviser. Off by default: App.tsx loads this file
 * only when VITE_AI_CHAT_ENABLED and VITE_AI_CHAT_API are set at build time.
 * Nothing is sent before the visitor's first message.
 * Switch-on steps: docs/AI-CHAT.md
 */

type Line = { who: 'ai' | 'visitor'; text: string };
/** `used` is set before the first send: the engine may hold a message whose reply was lost. */
type Chat = { id: string; used: boolean; lines: Line[] };

// The chat lives in this tab only, so it survives a reload and ends when the
// tab closes. Storage can be blocked; the chat still works then.
const KEY = 'ai-chat';
const fresh = (): Chat => ({ id: crypto.randomUUID(), used: false, lines: [] });

function load(): Chat {
  try {
    const old = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
    if (typeof old?.id === 'string' && Array.isArray(old.lines)) return old;
  } catch {
    /* start a new chat */
  }
  return fresh();
}

const GREETING: { text: string; lang?: string }[] = [
  { text: "Hi, I'm SYSmoAI's AI assistant, not a person. Tell me what is slowing your team down, and I'll help you see the options." },
  { text: 'বাংলাতেও লিখতে পারেন।', lang: 'bn' },
];

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2';
const aiBubble = 'max-w-[88%] self-start whitespace-pre-wrap break-words rounded-xl border border-ink/10 bg-white px-3.5 py-2.5';
const visitorBubble = 'max-w-[88%] self-end whitespace-pre-wrap break-words rounded-xl bg-ink px-3.5 py-2.5 text-white';

export default function ChatWidget({ api }: { api: string }) {
  const [open, setOpen] = useState(false);
  const [chat, setChat] = useState(load);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  // A message that failed keeps its id, so sending it again cannot be answered twice.
  const failed = useRef<{ id: string; text: string } | null>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(chat));
    } catch {
      /* storage blocked */
    }
  }, [chat]);

  useEffect(() => {
    if (open) input.current?.focus();
    else if (wasOpen.current) openButton.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [open, chat.lines]);

  async function send(e: FormEvent) {
    e.preventDefault();
    const message = text.trim();
    if (!message || busy) return;
    const messageId = failed.current?.text === message ? failed.current.id : crypto.randomUUID();
    setChat((c) => ({ ...c, used: true }));
    setBusy(true);
    setStatus('Writing a reply…');
    const answer = await sendMessage({
      api,
      sessionId: chat.id,
      messageId,
      text: message,
      page: window.location.pathname,
    });
    setBusy(false);
    if (!answer) {
      failed.current = { id: messageId, text: message };
      setStatus(`No reply came back. Your message is still here: send it again, or write to ${EMAIL}.`);
      return;
    }
    failed.current = null;
    setChat((c) => ({
      ...c,
      lines: [
        ...c.lines,
        { who: 'visitor' as const, text: message },
        ...answer.replies.map((reply) => ({ who: 'ai' as const, text: reply })),
      ].slice(-40),
    }));
    setText((t) => (t.trim() === message ? '' : t));
    // The team cannot write back into this chat, so always show how to reach it.
    const person = `For a person, use the Contact page or write to ${EMAIL}.`;
    if (!answer.replies.length) setStatus(`Your message arrived, but the AI has no reply to it. ${person}`);
    else setStatus(answer.handoff ? person : '');
    input.current?.focus();
  }

  async function erase() {
    if (chat.used) {
      setBusy(true);
      setStatus('Deleting…');
      const done = await eraseChat({ api, sessionId: chat.id });
      setBusy(false);
      if (!done) {
        setStatus(`The chat could not be deleted. Please try again, or write to ${EMAIL}.`);
        return;
      }
    }
    failed.current = null;
    setChat(fresh());
    setStatus('Chat deleted.');
  }

  function onKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 font-sans">
      {!open && (
        <button
          ref={openButton}
          type="button"
          aria-expanded={false}
          onClick={() => setOpen(true)}
          className={`min-h-11 rounded-full border border-white/20 bg-ink px-5 py-3 text-[15px] font-medium text-white shadow-lg hover:bg-brand ${focusRing}`}
        >
          Ask the AI adviser
        </button>
      )}
      {open && (
        <section
          role="dialog"
          aria-labelledby="ai-chat-title"
          onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
          className="flex h-[min(34rem,calc(100dvh-2rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-ink/15 bg-white text-ink shadow-2xl"
        >
          <header className="flex items-center justify-between bg-night py-1.5 pl-4 pr-1.5 text-white">
            <h2 id="ai-chat-title" className="text-base font-medium">SYSmoAI AI adviser</h2>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className={`h-11 w-11 rounded-full text-2xl leading-none ${focusRing}`}
            >
              ×
            </button>
          </header>

          <div
            ref={log}
            role="log"
            tabIndex={0}
            aria-label="Chat messages"
            className={`flex flex-1 flex-col gap-2.5 overflow-y-auto bg-paper p-4 text-[15px] leading-relaxed ${focusRing}`}
          >
            {GREETING.map((g) => (
              <p key={g.text} lang={g.lang} className={aiBubble}>
                {g.text}
              </p>
            ))}
            {chat.lines.map((l, i) => (
              <p key={i} className={l.who === 'ai' ? aiBubble : visitorBubble}>
                {l.who === 'visitor'
                  ? l.text
                  : replyParts(l.text).map((p, j) =>
                      p.href ? (
                        <a key={j} href={p.href} className="text-brand underline">
                          {p.text}
                        </a>
                      ) : (
                        p.text
                      ),
                    )}
              </p>
            ))}
          </div>
          <p role="status" className="bg-paper px-4 text-[13px] leading-relaxed text-ink-soft">
            {status}
          </p>

          <form onSubmit={send} className="flex items-end gap-2 border-t border-ink/10 p-3">
            <label htmlFor="ai-chat-text" className="sr-only">
              Your message
            </label>
            <textarea
              ref={input}
              id="ai-chat-text"
              rows={2}
              maxLength={MAX_TEXT}
              required
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={onKey}
              placeholder="Type your message"
              className="min-w-0 flex-1 resize-none rounded-xl border border-ink/30 bg-white px-3 py-2 text-[16px] leading-snug text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
            />
            <button
              type="submit"
              disabled={busy}
              className={`min-h-11 rounded-xl bg-ink px-4 text-[15px] font-medium text-white hover:bg-brand disabled:opacity-60 ${focusRing}`}
            >
              Send
            </button>
          </form>

          <p className="px-3 pb-3 text-xs leading-relaxed text-ink-soft">
            An AI answers here and can be wrong. Please don't share passwords or personal data. It may remember this chat so you
            don't have to repeat yourself.{' '}
            <Link href="/privacy-policy" className="text-ink underline">
              Privacy
            </Link>{' '}
            ·{' '}
            <Link href="/contact" className="text-ink underline">
              Contact a person
            </Link>{' '}
            ·{' '}
            <button type="button" onClick={erase} disabled={busy} className="text-ink underline">
              Delete chat
            </button>
          </p>
        </section>
      )}
    </div>
  );
}
