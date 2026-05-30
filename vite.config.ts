import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { readFileSync } from 'fs';
import { runAssistant } from './api/lib/assistantCore';

function readProjectEnv(): Record<string, string> {
  const merged = { ...loadEnv('development', process.cwd(), '') };
  try {
    const raw = readFileSync(path.resolve(process.cwd(), '.env'), 'utf8');
    for (const line of raw.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      const value = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
      merged[key] = value;
    }
  } catch {
    /* .env optional in CI */
  }
  return merged;
}

function assistantDevPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'primeflow-assistant-api',
    configureServer(server) {
      server.middlewares.use('/api/assistant', async (req, res, next) => {
        if (req.method === 'OPTIONS') {
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
          res.statusCode = 204;
          res.end();
          return;
        }

        if (req.method !== 'POST') {
          next();
          return;
        }

        try {
          const rawBody = await new Promise<string>((resolve, reject) => {
            const chunks: Buffer[] = [];
            req.on('data', (chunk: Buffer) => chunks.push(chunk));
            req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
            req.on('error', reject);
          });

          const payload = JSON.parse(rawBody) as {
            system?: string;
            messages?: { role: string; content: string }[];
          };

          const result = await runAssistant(payload, {
            OPENROUTER_API_KEY: env.OPENROUTER_API_KEY,
            OPENROUTER_MODEL: env.OPENROUTER_MODEL,
            HTTP_REFERER: 'http://localhost:5173',
          });

          res.statusCode = result.status;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify(result.ok ? { ok: true, reply: result.reply } : { ok: false, error: result.error })
          );
        } catch {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, error: 'Assistant is temporarily unavailable. Please try again.' }));
        }
      });
    },
  };
}

export default defineConfig(() => {
  const env = readProjectEnv();
  return {
    plugins: [react(), assistantDevPlugin(env)],
    base: './',
    resolve: {
      alias: { '@': path.resolve(__dirname, './src') },
    },
    build: { outDir: 'dist' },
  };
});
