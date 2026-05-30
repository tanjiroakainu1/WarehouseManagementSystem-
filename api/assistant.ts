/** Vercel serverless handler — self-contained (no subpath imports for ESM reliability). */
import type { VercelRequest, VercelResponse } from '@vercel/node';

type AssistantPayload = {
  system?: string;
  messages?: { role: string; content: string }[];
};

function cleanContent(raw: string): string {
  return raw
    .replace(/<\/?assistant>/gi, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .trim();
}

function parsePayload(body: unknown): AssistantPayload {
  if (typeof body === 'string') {
    try {
      return JSON.parse(body) as AssistantPayload;
    } catch {
      return {};
    }
  }
  return (body ?? {}) as AssistantPayload;
}

async function runAssistant(payload: AssistantPayload, referer?: string) {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim() ?? '';
  const model = process.env.OPENROUTER_MODEL?.trim() || 'openrouter/free';

  if (!apiKey) {
    return {
      status: 500 as const,
      body: { ok: false as const, error: 'Assistant is not configured. Add OPENROUTER_API_KEY in Vercel Environment Variables.' },
    };
  }

  const outMessages: { role: string; content: string }[] = [];
  if (payload.system?.trim()) {
    outMessages.push({ role: 'system', content: payload.system.trim() });
  }
  for (const msg of payload.messages ?? []) {
    const content = msg.content?.trim();
    if (!content) continue;
    if (msg.role === 'user' || msg.role === 'assistant') {
      outMessages.push({ role: msg.role, content });
    }
  }

  if (outMessages.length === 0) {
    return { status: 400 as const, body: { ok: false as const, error: 'No valid messages' } };
  }

  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': referer || 'https://primeflow-wms.vercel.app',
        'X-Title': 'PrimeFlow WMS Assistant',
      },
      body: JSON.stringify({
        model,
        messages: outMessages,
        temperature: 0.7,
        max_tokens: 2048,
      }),
    });

    const data = (await upstream.json()) as {
      choices?: { message?: { content?: string } }[];
    };

    const reply = cleanContent(data.choices?.[0]?.message?.content ?? '');

    if (!upstream.ok || !reply) {
      return {
        status: 502 as const,
        body: { ok: false as const, error: 'Assistant could not respond right now. Please try again.' },
      };
    }

    return { status: 200 as const, body: { ok: true as const, reply } };
  } catch {
    return {
      status: 502 as const,
      body: { ok: false as const, error: 'Assistant is temporarily unavailable. Please try again.' },
    };
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const payload = parsePayload(req.body);
    const host = req.headers.host;
    const referer = host ? `https://${host}` : undefined;
    const result = await runAssistant(payload, referer);
    return res.status(result.status).json(result.body);
  } catch {
    return res.status(500).json({ ok: false, error: 'Unexpected server error.' });
  }
}
