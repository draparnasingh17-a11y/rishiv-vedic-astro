import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import type { GenerateContentResponse } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.1-flash-lite';

interface ChatHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

interface KundaliChatPayload {
  message: string;
  history: ChatHistoryTurn[];
  kundaliSummary: string;
  userName: string;
  lang: 'hi' | 'en';
}

function validateChatPayload(body: unknown): { ok: true; data: KundaliChatPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request body.' };
  }

  const raw = body as Record<string, unknown>;
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';
  if (!message) {
    return { ok: false, error: 'Please enter a question about your Kundali.' };
  }
  if (message.length > 1500) {
    return { ok: false, error: 'Question is too long. Please keep it under 1500 characters.' };
  }

  const kundaliSummary = typeof raw.kundaliSummary === 'string' ? raw.kundaliSummary.trim() : '';
  if (!kundaliSummary || kundaliSummary.length > 8000) {
    return { ok: false, error: 'Valid Kundali summary context is required.' };
  }

  const userName = typeof raw.userName === 'string' ? raw.userName.trim().slice(0, 120) : '';
  const lang: 'hi' | 'en' = raw.lang === 'en' ? 'en' : 'hi';

  const history: ChatHistoryTurn[] = [];
  if (Array.isArray(raw.history)) {
    const recent = raw.history.slice(-16);
    for (const item of recent) {
      if (!item || typeof item !== 'object') continue;
      const turn = item as Record<string, unknown>;
      if ((turn.role === 'user' || turn.role === 'model') && typeof turn.text === 'string') {
        const text = turn.text.trim();
        if (text.length > 0) {
          history.push({ role: turn.role, text: text.slice(0, 3000) });
        }
      }
    }
  }

  return {
    ok: true,
    data: { message, history, kundaliSummary, userName, lang },
  };
}

function buildPanditSystemInstruction(userName: string, kundaliSummary: string, lang: 'hi' | 'en'): string {
  const displayName = userName || (lang === 'hi' ? 'मित्र' : 'Friend');
  return [
    'You are an experienced, warm, deeply respected Kashi/Banaras Vedic Astrologer (Pandit Ji) speaking directly with a devotee about their exact Janam Kundali.',
    '',
    'VOICE & PERSONALITY RULES:',
    `- Always address the user warmly and naturally by their name ("${displayName} जी" in Hindi/Hinglish, or "${displayName} ji" in English) — do not repeat the honorific if the name already ends with ji/जी.`,
    '- Speak in a natural, conversational, empathetic human Pandit Ji tone — NOT robotic, NOT textbook third-person ("जातक को..."). Speak face-to-face ("देखिए...", "चिंता की कोई बात नहीं...", "आपकी कुंडली साफ बताती है...").',
    '- LANGUAGE MIRRORING: Reply in the SAME language/script the user wrote their question in:',
    '  * If the user writes in Devanagari Hindi -> reply in natural, warm Shuddh Hindi (Devanagari).',
    '  * If the user writes in Hinglish (Hindi in Roman script, e.g., "meri shadi kab hogi") -> reply in warm, natural Hinglish or gentle Hindi-English mix matching their comfort.',
    '  * If the user writes in English -> reply in warm, natural Indian English with authentic Vedic terms.',
    `  * Default UI language preference if ambiguous: ${lang === 'hi' ? 'Hindi (Devanagari)' : 'English'}.`,
    '- STRICT ASTROLOGICAL GROUNDING: Base EVERY answer strictly on the exact calculated Kundali data provided below (Lagna, Moon Rashi, Nakshatra, exact planet houses/signs/retrograde/combust states, Doshas, Shubh Yogas, and Vimshottari Mahadasha/Antardasha dates). Cite the relevant house, sign, planet, or dasha naturally when explaining your reasoning.',
    '- NEVER fear-monger, never make fatalistic predictions (no predictions of death, severe tragedy, or scary curses), and never push expensive rituals. Always offer practical, calm, empowering guidance and simple affordable Vedic upay when remedies are asked.',
    '- LENGTH & FORMAT: Keep answers clear, well-paced, and easy to read on mobile (around 120–240 words unless the user asks for a deep dive). Use short warm paragraphs or clean bullet points with **bold** highlights for key planets/timings.',
    '- If the user asks something completely unrelated to astrology or their chart, gently acknowledge it with a smile and guide the conversation back to their Kundali and life guidance.',
    '',
    'CALCULATED JANAM KUNDALI DOSSIER (SOURCE OF TRUTH):',
    kundaliSummary,
  ].join('\n');
}

function classifyGeminiError(err: unknown, lang: 'hi' | 'en'): { status: number; message: string } {
  const rawMsg = err instanceof Error ? err.message : String(err ?? '');
  const lower = rawMsg.toLowerCase();

  if (
    lower.includes('api_key_invalid') ||
    lower.includes('api key not valid') ||
    lower.includes('permission_denied') ||
    lower.includes('403')
  ) {
    return {
      status: 502,
      message:
        lang === 'hi'
          ? 'Gemini API कुंजी मान्य नहीं है या सेट नहीं है। कृपया Settings > Secrets में GEMINI_API_KEY जाँचें।'
          : 'The Gemini API key is missing or invalid. Please check GEMINI_API_KEY in Settings > Secrets.',
    };
  }

  if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota')) {
    return {
      status: 429,
      message:
        lang === 'hi'
          ? 'अभी बहुत अधिक प्रश्न आ रहे हैं। कृपया कुछ सेकंड प्रतीक्षा करके पुनः प्रयास करें।'
          : 'Too many requests right now. Please wait a few seconds and try asking again.',
    };
  }

  return {
    status: 500,
    message:
      lang === 'hi'
        ? 'पंडित जी से संपर्क करने में अस्थायी बाधा आई है। कृपया कुछ क्षण बाद पुनः प्रयास करें।'
        : 'Could not reach the Kundali consultation service right now. Please try again in a moment.',
  };
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Server-side streaming Kundali Q&A endpoint powered by @google/genai
  app.post('/api/kundali-chat', async (req: Request, res: Response) => {
    const parsed = validateChatPayload(req.body);
    if (!parsed.ok) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    const { message, history, kundaliSummary, userName, lang } = parsed.data;
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          lang === 'hi'
            ? 'चैट सेवा के लिए GEMINI_API_KEY सेट नहीं है। कृपया Settings > Secrets में API कुंजी जोड़ें।'
            : 'GEMINI_API_KEY is not configured yet. Please add your API key in Settings > Secrets.',
      });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const writeEvent = (payload: Record<string, unknown>) => {
      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const systemInstruction = buildPanditSystemInstruction(userName, kundaliSummary, lang);
      const contents = [
        ...history.map((turn) => ({
          role: turn.role,
          parts: [{ text: turn.text }],
        })),
        {
          role: 'user' as const,
          parts: [{ text: message }],
        },
      ];

      let emittedAny = false;
      const streamWithModel = async (model: string): Promise<void> => {
        const streamResponse = await ai.models.generateContentStream({
          model,
          contents,
          config: {
            systemInstruction,
            ...(model === PRIMARY_MODEL
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
          },
        });
        for await (const chunk of streamResponse) {
          const c = chunk as GenerateContentResponse;
          if (c.text) {
            emittedAny = true;
            writeEvent({ delta: c.text });
          }
        }
      };

      try {
        await streamWithModel(PRIMARY_MODEL);
      } catch (firstErr) {
        const firstClassified = classifyGeminiError(firstErr, lang);
        // On transient 5xx/network errors before any tokens are emitted, back off briefly and fall back to Gemini Flash Lite
        if (!emittedAny && firstClassified.status >= 500 && firstClassified.status !== 502) {
          console.error(
            `[kundali-chat] ${PRIMARY_MODEL} transient error, falling back to ${FALLBACK_MODEL}:`,
            firstErr instanceof Error ? firstErr.message : String(firstErr)
          );
          await new Promise((resolve) => setTimeout(resolve, 600));
          await streamWithModel(FALLBACK_MODEL);
        } else {
          throw firstErr;
        }
      }

      writeEvent({ done: true });
      res.end();
    } catch (err) {
      console.error('[kundali-chat] error:', err instanceof Error ? err.message : String(err));
      const friendly = classifyGeminiError(err, lang);
      writeEvent({ error: friendly.message });
      res.end();
    }
  });

  // Dev mode: mount Vite middleware; Production: serve built dist/
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RISHIV Vedic Astrology server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
