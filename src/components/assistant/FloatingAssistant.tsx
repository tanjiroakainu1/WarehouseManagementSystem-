import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useWmsData } from '@/hooks/useWmsData';
import { sendAssistantMessage } from '@/lib/assistantApi';
import {
  ASSISTANT_GREETINGS,
  ASSISTANT_QUICK_QUESTIONS,
  buildSystemPrompt,
  getAssistantContextRole,
  type ChatMessage,
} from '@/lib/assistantContext';
import { APP_NAME } from '@/lib/brand';
import { ROLE_ICONS, ROLE_LABELS } from '@/lib/constants';

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function TypingDots() {
  return (
    <div className="flowai-typing flex items-center gap-1 px-1 py-2">
      <span /><span /><span />
    </div>
  );
}

export function FloatingAssistant() {
  const { currentUser } = useWmsData();
  const contextRole = getAssistantContextRole(currentUser?.role);
  const systemPrompt = useMemo(
    () => buildSystemPrompt(contextRole, currentUser?.fullName),
    [contextRole, currentUser?.fullName]
  );

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [online, setOnline] = useState<boolean | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const prevRoleRef = useRef(contextRole);

  const quickQuestions = ASSISTANT_QUICK_QUESTIONS[contextRole];
  const greeting = ASSISTANT_GREETINGS[contextRole];
  const roleBadge =
    contextRole === 'guest'
      ? '🌐 Visitor mode'
      : `${ROLE_ICONS[contextRole]} ${ROLE_LABELS[contextRole]}`;

  useEffect(() => {
    if (prevRoleRef.current !== contextRole) {
      prevRoleRef.current = contextRole;
      setMessages([]);
      setOnline(null);
    }
  }, [contextRole]);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        { id: uid(), role: 'assistant', content: greeting, ts: Date.now() },
      ]);
    }
  }, [open, messages.length, greeting]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 200);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const mobile = window.matchMedia('(max-width: 639px)').matches;
    if (!mobile) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      const userMsg: ChatMessage = { id: uid(), role: 'user', content: trimmed, ts: Date.now() };
      const nextMessages = [...messages, userMsg];
      setMessages(nextMessages);
      setInput('');
      setLoading(true);
      setOnline(null);

      const history = nextMessages
        .filter((m) => m.role === 'user' || m.role === 'assistant')
        .slice(-12)
        .map((m) => ({ role: m.role, content: m.content }));

      const result = await sendAssistantMessage({ system: systemPrompt, messages: history });

      setLoading(false);
      if (result.ok) {
        setOnline(true);
        setMessages((prev) => [
          ...prev,
          { id: uid(), role: 'assistant', content: result.reply, ts: Date.now() },
        ]);
      } else {
        setOnline(false);
        setMessages((prev) => [
          ...prev,
          { id: uid(), role: 'assistant', content: `⚠️ ${result.error}`, ts: Date.now() },
        ]);
      }
    },
    [loading, messages, systemPrompt]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void send(input);
    }
  };

  return (
    <>
      {open && (
        <button
          type="button"
          className="flowai-backdrop fixed inset-0 z-[199] bg-orange-950/30 backdrop-blur-[2px] sm:bg-transparent sm:backdrop-blur-none"
          onClick={() => setOpen(false)}
          aria-label="Close assistant overlay"
        />
      )}

      <div className="flowai-root pointer-events-none fixed inset-0 z-[200]">
        {/* Chat panel */}
        <div
          className={`flowai-panel pointer-events-auto fixed z-[201] flex w-[min(calc(100vw-1rem),420px)] flex-col overflow-hidden rounded-3xl border border-orange-200/90 bg-white shadow-2xl shadow-orange-900/25 transition-all duration-300 ${
            open
              ? 'flowai-panel-open translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-4 scale-95 opacity-0'
          }`}
          style={{ height: 'min(680px, calc(100dvh - 5rem))', maxHeight: 'calc(100dvh - 5rem)' }}
          aria-hidden={!open}
          role="dialog"
          aria-label="FlowAI Assistant"
        >
          {/* Header — fixed height, never clipped */}
          <header className="shrink-0 border-b border-orange-400/20 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 px-4 pb-3.5 pt-4 text-white sm:px-5 sm:pt-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flowai-orb flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-lg backdrop-blur sm:h-11 sm:w-11 sm:rounded-2xl sm:text-xl">
                  ✨
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-bold uppercase tracking-[0.15em] text-orange-100 sm:tracking-[0.2em]">
                    PrimeFlow Intelligence
                  </p>
                  <h2 className="truncate text-base font-extrabold leading-snug sm:text-lg">FlowAI Assistant</h2>
                  <p className="mt-0.5 truncate text-[11px] text-orange-50/90">{roleBadge}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-sm transition hover:bg-white/25"
                aria-label="Close assistant"
              >
                ✕
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-semibold">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
                  online === null ? 'bg-white/15' : online ? 'bg-emerald-500/30' : 'bg-red-500/30'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    online === null ? 'animate-pulse bg-orange-200' : online ? 'bg-emerald-300' : 'bg-red-300'
                  }`}
                />
                {online === null ? 'Ready' : online ? 'Online · Ask anything' : 'Offline · Retry send'}
              </span>
              <span className="text-orange-100/70">{APP_NAME}</span>
            </div>
          </header>

          {/* Messages — scrollable main area */}
          <div
            ref={scrollRef}
            className="flowai-messages min-h-0 flex-1 space-y-3 overflow-y-auto overflow-x-hidden bg-gradient-to-b from-orange-50/90 to-white px-3 py-4 sm:px-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`flowai-bubble max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm sm:max-w-[88%] ${
                    msg.role === 'user'
                      ? 'rounded-br-md bg-gradient-to-br from-orange-500 to-orange-600 text-white'
                      : 'rounded-bl-md border border-orange-100 bg-white text-orange-950'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-orange-400">FlowAI</p>
                  )}
                  <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{msg.content}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md border border-orange-100 bg-white px-4 py-2 shadow-sm">
                  <TypingDots />
                </div>
              </div>
            )}
          </div>

          {/* Quick questions — capped height with scroll */}
          <div className="shrink-0 border-t border-orange-100 bg-orange-50/80 px-3 py-2.5 sm:px-4">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-orange-500">Quick questions</p>
            <div className="flowai-chips flex max-h-24 flex-wrap gap-1.5 overflow-y-auto overscroll-contain pb-0.5 sm:max-h-28">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={loading}
                  onClick={() => void send(q)}
                  className="flowai-chip shrink-0 rounded-full border border-orange-200 bg-white px-2.5 py-1.5 text-left text-[10px] font-medium leading-snug text-orange-800 shadow-sm transition hover:border-orange-400 hover:bg-orange-50 disabled:opacity-50 sm:px-3 sm:text-[11px]"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="shrink-0 border-t border-orange-100 bg-white px-3 py-3 safe-pb sm:px-4">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={2}
                placeholder="Ask about PrimeFlow, your role, or anything else…"
                className="max-h-28 min-h-[48px] flex-1 resize-none rounded-2xl border-2 border-orange-200 bg-orange-50/50 px-3.5 py-2.5 text-sm text-orange-950 outline-none transition placeholder:text-orange-300 focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flowai-send flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-lg text-white shadow-lg shadow-orange-300/40 transition hover:from-orange-600 hover:to-orange-700 disabled:opacity-40"
                aria-label="Send message"
              >
                ➤
              </button>
            </div>
            <p className="mt-2 text-center text-[9px] text-orange-400/80">
              Powered by PrimeFlow Intelligence · Secure & private
            </p>
          </form>
        </div>

        {/* Launcher */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`flowai-launcher pointer-events-auto fixed bottom-4 right-3 z-[202] flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 px-4 py-3 text-white shadow-2xl shadow-orange-900/30 transition hover:scale-105 hover:shadow-orange-900/40 sm:bottom-5 sm:right-5 ${
            open ? 'flowai-launcher-active' : ''
          }`}
          aria-expanded={open}
          aria-label={open ? 'Close FlowAI assistant' : 'Open FlowAI assistant'}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-lg">
            {open ? '✕' : '✨'}
          </span>
          <span className="hidden pr-1 text-sm font-bold sm:inline">{open ? 'Close' : 'Ask FlowAI'}</span>
        </button>
      </div>
    </>
  );
}
