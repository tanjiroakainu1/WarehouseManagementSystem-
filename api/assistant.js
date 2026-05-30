/** Vercel serverless — plain JS for zero TS/build failures on deploy. */

function cleanContent(raw) {
  return String(raw)
    .replace(/<\/?assistant>/gi, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .trim();
}

function parsePayload(body) {
  if (typeof body === 'string') {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  return body && typeof body === 'object' ? body : {};
}

async function runAssistant(payload, referer) {
  const apiKey = (process.env.OPENROUTER_API_KEY || '').trim();
  const model = (process.env.OPENROUTER_MODEL || 'openrouter/free').trim();

  if (!apiKey) {
    return {
      status: 500,
      body: {
        ok: false,
        error: 'Assistant is not configured. Add OPENROUTER_API_KEY in Vercel → Settings → Environment Variables, then redeploy.',
      },
    };
  }

  const outMessages = [];
  if (payload.system && String(payload.system).trim()) {
    outMessages.push({ role: 'system', content: String(payload.system).trim() });
  }

  for (const msg of payload.messages || []) {
    if (!msg || !msg.content) continue;
    const content = String(msg.content).trim();
    if (!content) continue;
    if (msg.role === 'user' || msg.role === 'assistant') {
      outMessages.push({ role: msg.role, content });
    }
  }

  if (outMessages.length === 0) {
    return { status: 400, body: { ok: false, error: 'No valid messages' } };
  }

  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': referer || 'https://warehouse-management-system-sable.vercel.app',
        'X-Title': 'PrimeFlow WMS Assistant',
      },
      body: JSON.stringify({
        model,
        messages: outMessages,
        temperature: 0.7,
        max_tokens: 2048,
      }),
    });

    const data = await upstream.json();
    const reply = cleanContent(data?.choices?.[0]?.message?.content || '');

    if (!upstream.ok || !reply) {
      return {
        status: 502,
        body: { ok: false, error: 'Assistant could not respond right now. Please try again.' },
      };
    }

    return { status: 200, body: { ok: true, reply } };
  } catch {
    return {
      status: 502,
      body: { ok: false, error: 'Assistant is temporarily unavailable. Please try again.' },
    };
  }
}

export default async function handler(req, res) {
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
    const host = req.headers?.host;
    const referer = host ? `https://${host}` : undefined;
    const result = await runAssistant(payload, referer);
    return res.status(result.status).json(result.body);
  } catch (err) {
    console.error('assistant handler error', err);
    return res.status(500).json({ ok: false, error: 'Unexpected server error.' });
  }
}
