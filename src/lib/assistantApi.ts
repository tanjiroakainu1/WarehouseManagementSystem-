import type { ChatMessage } from '@/lib/assistantContext';

/**
 * Assistant API endpoint resolution:
 * - Vercel + local dev → /api/assistant (serverless / Vite middleware)
 * - XAMPP / PHP hosting → set VITE_ASSISTANT_API=./api/assistant.php in .env
 */
function resolveAssistantEndpoint(): string {
  const override = import.meta.env.VITE_ASSISTANT_API as string | undefined;
  if (override?.trim()) return override.trim();
  return '/api/assistant';
}

const ASSISTANT_ENDPOINT = resolveAssistantEndpoint();

export type AssistantRequest = {
  system: string;
  messages: Pick<ChatMessage, 'role' | 'content'>[];
};

export type AssistantResponse =
  | { ok: true; reply: string }
  | { ok: false; error: string };

export async function sendAssistantMessage(payload: AssistantRequest): Promise<AssistantResponse> {
  try {
    const res = await fetch(ASSISTANT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const text = await res.text();
    try {
      const data = JSON.parse(text) as AssistantResponse;
      if (!data.ok) {
        return { ok: false, error: data.error || 'Assistant could not respond. Please try again.' };
      }
      return data;
    } catch {
      return {
        ok: false,
        error: res.ok
          ? 'Assistant returned an invalid response. Please try again.'
          : `Assistant unavailable (${res.status}). Check Vercel env vars and redeploy.`,
      };
    }
  } catch {
    return { ok: false, error: 'Network error. Check your connection and try again.' };
  }
}

export async function pingAssistant(system: string): Promise<AssistantResponse> {
  return sendAssistantMessage({
    system,
    messages: [{ role: 'user', content: 'Reply with exactly: FlowAI is online and ready to help!' }],
  });
}

export { ASSISTANT_ENDPOINT };
