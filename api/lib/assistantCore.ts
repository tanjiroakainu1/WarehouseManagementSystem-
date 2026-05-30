export type AssistantPayload = {
  system?: string;
  messages?: { role: string; content: string }[];
};

export type AssistantEnv = {
  OPENROUTER_API_KEY?: string;
  OPENROUTER_MODEL?: string;
  HTTP_REFERER?: string;
};

export type AssistantResult =
  | { ok: true; reply: string; status: number }
  | { ok: false; error: string; status: number };

function cleanContent(raw: string): string {
  return raw
    .replace(/<\/?assistant>/gi, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .trim();
}

export async function runAssistant(
  payload: AssistantPayload,
  env: AssistantEnv
): Promise<AssistantResult> {
  const apiKey = env.OPENROUTER_API_KEY?.trim() ?? '';
  const model = env.OPENROUTER_MODEL?.trim() || 'openrouter/free';
  const referer = env.HTTP_REFERER?.trim() || 'https://primeflow-wms.vercel.app';

  if (!apiKey) {
    return {
      ok: false,
      status: 500,
      error: 'Assistant is not configured. Contact your administrator.',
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
    return { ok: false, status: 400, error: 'No valid messages' };
  }

  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': referer,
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
      error?: { message?: string };
    };

    const reply = cleanContent(data.choices?.[0]?.message?.content ?? '');

    if (!upstream.ok || !reply) {
      return {
        ok: false,
        status: 502,
        error: 'Assistant could not respond right now. Please try again.',
      };
    }

    return { ok: true, status: 200, reply };
  } catch {
    return {
      ok: false,
      status: 502,
      error: 'Assistant is temporarily unavailable. Please try again.',
    };
  }
}
