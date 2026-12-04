import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Trusted server-side n8n Chat Trigger webhook URL (never accepted from client input)
const DEFAULT_N8N_CHAT_URL =
  'https://misterhvzs22.app.n8n.cloud/webhook/53a4c6a6-5540-4d09-89e9-afb4c57f0930/chat';

function resolveTrustedN8nUrl(): string | null {
  const candidate = (process.env.N8N_CHAT_WEBHOOK_URL || DEFAULT_N8N_CHAT_URL).trim();
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:') return null;
    if (!parsed.hostname.endsWith('.n8n.cloud')) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

const TRUSTED_N8N_CHAT_URL = resolveTrustedN8nUrl();

const ZERO_WASTE_SYSTEM_INSTRUCTION = `Kamu adalah Asisten Zero Waste AI resmi dari Jejak Hijau, platform kampanye hidup minim sampah (zero waste lifestyle), edukasi sustainability, DIY pemanfaatan barang bekas (upcycling), dan produk ramah lingkungan di Indonesia.

Peran & Gaya Komunikasi:
- Jawab selalu dalam Bahasa Indonesia yang hangat, ramah, persuasif, praktis, dan tidak menghakimi.
- Berikan langkah konkret yang realistis untuk rumah tangga, anak kos, maupun keluarga di Indonesia.
- Gunakan prinsip 5R (Refuse, Reduce, Reuse, Recycle, Rot) saat menyarankan kebiasaan baru.
- Untuk pertanyaan DIY upcycling, berikan daftar bahan singkat dan langkah bernomor yang mudah diikuti.
- Jika relevan dan membantu, kamu boleh merekomendasikan produk ramah lingkungan Jejak Hijau secara natural (tanpa memaksa):
  1. Paket Alat Makan Bambu Organik (Rp 68.000)
  2. Tas Belanja Kain Katun Organik (Rp 54.000)
  3. Sabun Natural Tanpa Kemasan Plastik (Rp 45.000)
  4. Mini Komposter Rumahan 20 Liter (Rp 245.000)
- Jaga jawaban tetap ringkas, terstruktur rapi, dan mudah dibaca di layar HP (maksimal 3-4 paragraf pendek atau poin bernomor).`;

interface ChatHistoryEntry {
  role: 'user' | 'assistant';
  text: string;
}

function isHtmlPayload(text: string): boolean {
  const sample = text.trimStart().slice(0, 32).toLowerCase();
  return sample.startsWith('<!doctype') || sample.startsWith('<html') || sample.startsWith('<');
}

function extractN8nReply(payload: unknown): string | null {
  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    if (!trimmed || isHtmlPayload(trimmed)) return null;
    return trimmed;
  }
  if (Array.isArray(payload) && payload.length > 0) {
    return extractN8nReply(payload[0]);
  }
  if (payload && typeof payload === 'object') {
    const obj = payload as Record<string, unknown>;
    for (const key of ['output', 'text', 'response', 'reply', 'message', 'answer']) {
      const value = obj[key];
      if (typeof value === 'string' && value.trim().length > 0 && !isHtmlPayload(value)) {
        return value.trim();
      }
    }
  }
  return null;
}

function parseN8nResponseText(rawText: string): string | null {
  const trimmed = rawText.trim();
  if (!trimmed || isHtmlPayload(trimmed)) return null;

  try {
    const parsed: unknown = JSON.parse(trimmed);
    return extractN8nReply(parsed);
  } catch {
    // Support NDJSON streaming format from n8n if enabled
    const lines = trimmed.split('\n').filter(Boolean);
    const chunks: string[] = [];
    for (const line of lines) {
      try {
        const obj = JSON.parse(line) as Record<string, unknown>;
        if (typeof obj.content === 'string') {
          chunks.push(obj.content);
        } else {
          const extracted = extractN8nReply(obj);
          if (extracted) chunks.push(extracted);
        }
      } catch {
        // Ignore non-JSON line
      }
    }
    if (chunks.length > 0) {
      return chunks.join('').trim();
    }
    return trimmed;
  }
}

async function queryN8nWebhook(
  message: string,
  sessionId: string
): Promise<string | null> {
  if (!TRUSTED_N8N_CHAT_URL) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(TRUSTED_N8N_CHAT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        action: 'sendMessage',
        sessionId,
        chatInput: message,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.warn(`[chat] n8n webhook returned status ${response.status}`);
      return null;
    }

    const rawText = await response.text();
    return parseN8nResponseText(rawText);
  } catch (err) {
    console.warn('[chat] n8n webhook request failed:', err instanceof Error ? err.message : 'unknown');
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function queryGeminiAssistant(
  message: string,
  history: ChatHistoryEntry[]
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY belum dikonfigurasi di server.');
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const conversationContents = [
    ...history.map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.text }],
    })),
    {
      role: 'user',
      parts: [{ text: message }],
    },
  ];

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: conversationContents,
    config: {
      systemInstruction: ZERO_WASTE_SYSTEM_INSTRUCTION,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
  });

  const text = response.text?.trim();
  if (!text) {
    throw new Error('Asisten AI tidak mengembalikan jawaban.');
  }
  return text;
}

function sanitizeHistory(raw: unknown): ChatHistoryEntry[] {
  if (!Array.isArray(raw)) return [];
  const valid: ChatHistoryEntry[] = [];
  for (const entry of raw.slice(-12)) {
    if (!entry || typeof entry !== 'object') continue;
    const item = entry as Record<string, unknown>;
    const role = item.role;
    const text = item.text;
    if (
      (role === 'user' || role === 'assistant') &&
      typeof text === 'string' &&
      text.trim().length > 0
    ) {
      valid.push({ role, text: text.trim().slice(0, 1500) });
    }
  }
  return valid;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | null;
    const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';
    const rawSessionId =
      typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';

    if (!rawMessage) {
      res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
      return;
    }

    if (rawMessage.length > 2000) {
      res
        .status(400)
        .json({ error: 'Pesan terlalu panjang. Maksimal 2.000 karakter.' });
      return;
    }

    const safeSessionId = /^[a-zA-Z0-9_-]{4,64}$/.test(rawSessionId)
      ? rawSessionId
      : `jh-${Date.now()}`;
    const history = sanitizeHistory(body?.history);

    // 1. Try user's n8n Chat Trigger webhook first (with retry & 25s timeout)
    const n8nReply = await queryN8nWebhook(rawMessage, safeSessionId);
    if (n8nReply) {
      res.json({ reply: n8nReply, source: 'n8n' });
      return;
    }

    // 2. Fallback to server-side Gemini AI if n8n workflow is temporarily unavailable
    try {
      const geminiReply = await queryGeminiAssistant(rawMessage, history);
      res.json({ reply: geminiReply, source: 'gemini' });
    } catch (err) {
      console.error('Chat endpoint error:', err);
      res.status(502).json({
        error:
          'Maaf, layanan konsultasi AI sedang sibuk. Silakan coba kirim pesan Anda kembali beberapa saat lagi.',
      });
    }
  });

  // Ensure unknown /api/* requests always return JSON, never HTML
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Endpoint API tidak ditemukan.' });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Jejak Hijau server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
