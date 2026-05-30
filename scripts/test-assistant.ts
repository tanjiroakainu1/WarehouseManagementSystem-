/**
 * Final FlowAI test — runs the same core logic used by Vercel & Vite dev.
 * Usage: npm run test:assistant
 */
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { runAssistant } from '../api/lib/assistantCore.ts';

function loadEnv(): Record<string, string> {
  const vars: Record<string, string> = {};
  try {
    const raw = readFileSync(resolve(process.cwd(), '.env'), 'utf8');
    for (const line of raw.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      vars[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
    }
  } catch {
    console.error('Missing .env — copy .env.example and add OPENROUTER_API_KEY');
    process.exit(1);
  }
  return vars;
}

const env = loadEnv();

const tests = [
  {
    name: 'PrimeFlow system question',
    payload: {
      system: 'You are FlowAI for PrimeFlow WMS.',
      messages: [{ role: 'user', content: 'What is PrimeFlow WMS in one sentence?' }],
    },
  },
  {
    name: 'General knowledge question',
    payload: {
      system: 'You are FlowAI. Answer any topic.',
      messages: [{ role: 'user', content: 'What is the capital of Japan? Reply in one word.' }],
    },
  },
];

let passed = 0;

for (const test of tests) {
  process.stdout.write(`Testing: ${test.name}… `);
  const result = await runAssistant(test.payload, {
    OPENROUTER_API_KEY: env.OPENROUTER_API_KEY,
    OPENROUTER_MODEL: env.OPENROUTER_MODEL,
    HTTP_REFERER: 'https://primeflow-wms.vercel.app',
  });

  if (result.ok) {
    console.log('OK');
    console.log(`  → ${result.reply.slice(0, 120)}${result.reply.length > 120 ? '…' : ''}\n`);
    passed++;
  } else {
    console.log('FAILED');
    console.error(`  → ${result.error}\n`);
  }
}

console.log(`${passed}/${tests.length} tests passed`);
process.exit(passed === tests.length ? 0 : 1);
