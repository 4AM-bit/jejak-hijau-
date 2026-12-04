import { useEffect, useRef, useState } from 'react';
import { Leaf, Loader2, RotateCcw, Send, X } from 'lucide-react';
import { EXTERNAL_LINKS, isPlaceholderUrl } from '../data/campaignData';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface ZeroWasteChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Halo! Saya Asisten Zero Waste AI dari Jejak Hijau. Ceritakan tantangan sampah harian di rumah Anda, barang bekas yang ingin diolah, atau tips hidup minim sampah yang ingin Anda mulai hari ini.',
};

const QUICK_PROMPTS = [
  'Cara mulai hidup minim sampah untuk pemula di rumah?',
  'Ide pemanfaatan botol kaca & kain perca bekas?',
  'Resep mudah membuat eco-enzyme dari kulit buah?',
  'Cara mengompos sisa dapur tanpa bau di ruang sempit?',
];

function createSessionId(): string {
  return `jh-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function isHtmlText(raw: string): boolean {
  const sample = raw.trimStart().slice(0, 32).toLowerCase();
  return sample.startsWith('<!doctype') || sample.startsWith('<html') || sample.startsWith('<');
}

function extractReplyFromPayload(payload: unknown): string | null {
  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return trimmed && !isHtmlText(trimmed) ? trimmed : null;
  }
  if (Array.isArray(payload) && payload.length > 0) {
    return extractReplyFromPayload(payload[0]);
  }
  if (payload && typeof payload === 'object') {
    const obj = payload as Record<string, unknown>;
    for (const key of ['reply', 'output', 'text', 'response', 'message', 'answer']) {
      const value = obj[key];
      if (typeof value === 'string' && value.trim().length > 0 && !isHtmlText(value)) {
        return value.trim();
      }
    }
  }
  return null;
}

function parseReplySafely(rawText: string): { reply: string | null; error: string | null } {
  const trimmed = rawText.trim();
  if (!trimmed || isHtmlText(trimmed)) {
    return { reply: null, error: null };
  }

  try {
    const parsed: unknown = JSON.parse(trimmed);
    const reply = extractReplyFromPayload(parsed);
    if (reply) return { reply, error: null };

    if (parsed && typeof parsed === 'object') {
      const errVal = (parsed as Record<string, unknown>).error;
      if (typeof errVal === 'string' && errVal.trim()) {
        return { reply: null, error: errVal.trim() };
      }
    }
    return { reply: null, error: null };
  } catch {
    // Support NDJSON streaming lines if returned directly
    const lines = trimmed.split('\n').filter(Boolean);
    const chunks: string[] = [];
    for (const line of lines) {
      try {
        const obj = JSON.parse(line) as Record<string, unknown>;
        if (typeof obj.content === 'string') {
          chunks.push(obj.content);
        } else {
          const extracted = extractReplyFromPayload(obj);
          if (extracted) chunks.push(extracted);
        }
      } catch {
        // Ignore non-JSON line
      }
    }
    if (chunks.length > 0) {
      return { reply: chunks.join('').trim(), error: null };
    }
    return { reply: trimmed, error: null };
  }
}

async function requestViaBackendApi(
  message: string,
  sessionId: string,
  history: Array<{ role: 'user' | 'assistant'; text: string }>
): Promise<{ reply: string | null; shouldFallbackDirect: boolean; error: string | null }> {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ message, sessionId, history }),
    });

    const rawText = await response.text();
    if (isHtmlText(rawText)) {
      // Static preview or gateway returned HTML instead of API JSON — fallback to direct n8n webhook
      return { reply: null, shouldFallbackDirect: true, error: null };
    }

    const parsed = parseReplySafely(rawText);
    if (response.ok && parsed.reply) {
      return { reply: parsed.reply, shouldFallbackDirect: false, error: null };
    }

    // If backend endpoint is unavailable (404/405/502/503/504), fallback to direct n8n CORS call
    if (response.status === 404 || response.status === 405 || response.status >= 500) {
      return { reply: null, shouldFallbackDirect: true, error: parsed.error };
    }

    return {
      reply: null,
      shouldFallbackDirect: false,
      error: parsed.error || 'Permintaan tidak dapat diproses. Silakan coba lagi.',
    };
  } catch {
    return { reply: null, shouldFallbackDirect: true, error: null };
  }
}

async function requestDirectN8nWebhook(
  message: string,
  sessionId: string
): Promise<string | null> {
  const url = EXTERNAL_LINKS.chatbotUrl;
  if (isPlaceholderUrl(url)) return null;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/plain, */*',
      },
      body: JSON.stringify({
        action: 'sendMessage',
        sessionId,
        chatInput: message,
      }),
      signal: controller.signal,
    });

    if (!response.ok) return null;
    const rawText = await response.text();
    const parsed = parseReplySafely(rawText);
    return parsed.reply;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#1B3429]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={idx} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

function AssistantMessageContent({ text }: { text: string }) {
  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`${keyPrefix}-list`} className="space-y-1.5 pl-4 list-disc">
        {listItems.map((item, idx) => (
          <li key={idx} className="leading-relaxed">
            {renderInlineFormatting(item)}
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`empty-${index}`);
      return;
    }

    if (/^[-*_]{3,}$/.test(line)) {
      flushList(`hr-${index}`);
      blocks.push(<hr key={`hr-${index}`} className="border-[#EEF2EC] my-2" />);
      return;
    }

    const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
    if (headingMatch) {
      flushList(`h-${index}`);
      blocks.push(
        <p
          key={`h-${index}`}
          className="font-display font-semibold text-[#1B3429] text-[15px] pt-1"
        >
          {renderInlineFormatting(headingMatch[1])}
        </p>
      );
      return;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      return;
    }

    flushList(`p-${index}`);
    blocks.push(
      <p key={`p-${index}`} className="leading-relaxed">
        {renderInlineFormatting(line)}
      </p>
    );
  });

  flushList('end');

  return <div className="space-y-2.5">{blocks}</div>;
}

export function ZeroWasteChatDrawer({
  isOpen,
  onClose,
}: ZeroWasteChatDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    INITIAL_ASSISTANT_MESSAGE,
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const sessionIdRef = useRef<string>(createSessionId());
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg('');
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForServer = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // 1. Call n8n Embedded Chat webhook directly via CORS POST (works in dev, shared preview, and static builds)
      let finalReply = await requestDirectN8nWebhook(
        trimmed,
        sessionIdRef.current
      );
      let backendError: string | null = null;

      // 2. Fallback to Express /api/chat (server proxy + Gemini assistant) if direct call is unavailable
      if (!finalReply) {
        const backendResult = await requestViaBackendApi(
          trimmed,
          sessionIdRef.current,
          historyForServer
        );
        finalReply = backendResult.reply;
        backendError = backendResult.error;
      }

      if (!finalReply) {
        throw new Error(
          backendError ||
            'Maaf, layanan konsultasi AI sedang sibuk. Silakan coba kirim pesan Anda kembali beberapa saat lagi.'
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: finalReply,
        },
      ]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Gagal mengirim pesan. Silakan coba kembali.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    sessionIdRef.current = createSessionId();
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
    setErrorMsg('');
    setInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="zero-waste-chat-title"
    >
      <div
        className="fixed inset-0 bg-[#13261E]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg bg-[#FAF9F5] h-full flex flex-col border-l border-[#DCE3D8] shadow-xl">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#1B3429] text-[#FAF9F5] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-[#FAF9F5]/12 flex items-center justify-center shrink-0">
              <Leaf className="w-5 h-5 text-[#B8D0C0]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                id="zero-waste-chat-title"
                className="font-display text-base sm:text-lg font-semibold text-[#FAF9F5] truncate"
              >
                Konsultasi Zero Waste AI
              </h2>
              <p className="text-xs text-[#C7D4CB] truncate">
                Pendampingan 1-on-1 hidup minim sampah &amp; DIY upcycling
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              aria-label="Mulai percakapan baru"
              title="Mulai percakapan baru"
              className="w-9 h-9 rounded-lg border border-[#FAF9F5]/15 flex items-center justify-center text-[#D8E2DB] hover:bg-[#FAF9F5]/10 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela konsultasi AI"
              className="w-9 h-9 rounded-lg border border-[#FAF9F5]/15 flex items-center justify-center text-[#D8E2DB] hover:bg-[#FAF9F5]/10 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? 'bg-[#1B3429] text-[#FAF9F5] rounded-br-sm whitespace-pre-line'
                      : 'bg-white border border-[#DCE3D8] text-[#1C2620] rounded-bl-sm'
                  }`}
                >
                  {isUser ? msg.text : <AssistantMessageContent text={msg.text} />}
                </div>
              </div>
            );
          })}

          {messages.length === 1 && !isLoading && (
            <div className="pt-2 space-y-2">
              <p className="text-xs font-medium text-[#58695F]">
                Pilih pertanyaan cepat untuk memulai:
              </p>
              <div className="flex flex-col gap-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="text-left text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#EEF2EC] hover:bg-[#E2EAE0] text-[#1B3429] font-medium transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isLoading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm px-4 py-3 bg-white border border-[#DCE3D8] text-sm text-[#58695F]">
                <Loader2 className="w-4 h-4 animate-spin text-[#4A7059]" />
                <span>Sedang menyiapkan jawaban...</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-[#B5583A]/10 border border-[#B5583A]/30 text-xs sm:text-sm text-[#97452B]"
            >
              {errorMsg}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <form
          onSubmit={handleSubmit}
          className="p-4 sm:p-5 bg-white border-t border-[#DCE3D8] flex items-center gap-2.5"
        >
          <label htmlFor="zero-waste-chat-input" className="sr-only">
            Tulis pertanyaan Anda tentang hidup minim sampah
          </label>
          <input
            ref={inputRef}
            id="zero-waste-chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Tanyakan tips 5R, DIY barang bekas, atau kompos..."
            maxLength={2000}
            className="flex-1 px-4 py-3 text-sm bg-[#FAF9F5] border border-[#DCE3D8] rounded-xl text-[#1C2620] placeholder:text-[#58695F] focus:outline-none focus:border-[#4A7059] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Kirim pesan"
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#B5583A] hover:bg-[#97452B] disabled:bg-[#B5583A]/40 text-white transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
