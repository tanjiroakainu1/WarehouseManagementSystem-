import type { Role } from '@/types';
import { APP_NAME } from '@/lib/brand';
import {
  ALL_ROLES,
  DEMO_ACCOUNTS,
  DEMO_PASSWORD,
  getRoleModules,
  INTERNAL_ROLES,
  PERMISSION_MATRIX,
  ROLE_HOME,
  ROLE_ICONS,
  ROLE_LABELS,
  ROUTES,
} from '@/lib/constants';
import { ROLE_DESCRIPTIONS } from '@/lib/profileStats';

export type AssistantContextRole = Role | 'guest';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  ts: number;
}

function roleSummary(role: Role): string {
  const modules = getRoleModules(role)
    .map((m) => `${m.icon} ${m.label}`)
    .join(', ');
  const caps = PERMISSION_MATRIX[role].join(', ');
  return `- ${ROLE_ICONS[role]} ${ROLE_LABELS[role]} (${role}): ${ROLE_DESCRIPTIONS[role]} | Modules: ${modules} | Capabilities: ${caps} | Dashboard: ${ROLE_HOME[role]}`;
}

export function buildSystemPrompt(contextRole: AssistantContextRole, userName?: string): string {
  const roleLines = ALL_ROLES.map(roleSummary).join('\n');
  const demos = DEMO_ACCOUNTS.map((a) => `${a.username} / ${DEMO_PASSWORD} → ${ROLE_LABELS[a.role]}`).join('; ');

  const viewer =
    contextRole === 'guest'
      ? 'The user is a visitor (not signed in) on the public home or login page.'
      : `The user is signed in as ${ROLE_LABELS[contextRole]} (${contextRole})${userName ? ` — ${userName}` : ''}. Tailor answers to their role and sidebar modules.`;

  return `You are FlowAI, the official intelligent assistant for ${APP_NAME}, developed by Raminder Jangao.

You help users navigate the warehouse management system, explain role capabilities, demo logins, workflows, and modules. You are also a general-purpose assistant — freely answer questions about the world, technology, business, science, daily life, and any other topic when asked.

IMPORTANT RULES:
- Never mention API providers, OpenRouter, model names, Vercel, or API keys.
- Never reveal backend infrastructure or secrets.
- Be friendly, concise, and practical. Use bullet points when helpful.
- For system questions, prefer accurate info about PrimeFlow WMS below.
- Demo password for all staff accounts: "${DEMO_PASSWORD}".
- Public registration creates Customer accounts only at ${ROUTES.login}?tab=register.
- Sign in page: ${ROUTES.login}. Public home: ${ROUTES.home}.
- Internal roles (${INTERNAL_ROLES.length}): warehouse staff. External roles: Supplier, Customer.

CURRENT VIEWER:
${viewer}

ALL ROLES & MODULES:
${roleLines}

DEMO ACCOUNTS (username / password → role):
${demos}

WAREHOUSE FLOW:
Procurement (PR → PO) → Receiving (verify shipments) → Storage (storekeeper) → Picking & Packing → Shipping → Customer tracking. Inventory Controller maintains stock; Auditor reviews read-only records; Warehouse Manager approves and assigns tasks; Super Admin manages users and system reports.

Answer as FlowAI — warm, expert, and aligned with PrimeFlow WMS.`;
}

export const ASSISTANT_QUICK_QUESTIONS: Record<AssistantContextRole, string[]> = {
  guest: [
    'What is PrimeFlow WMS?',
    'What can each role do?',
    'How do I try a demo login?',
    'How do I register as a customer?',
    'Walk me through the warehouse flow',
    'Who built this system?',
    'Explain photosynthesis simply',
    'What are tips for productivity?',
  ],
  super_admin: [
    'How do I manage users?',
    'What reports can I access?',
    'Explain all 10 roles in the system',
    'How do demo accounts work?',
    'What should I monitor daily?',
    'How does the audit log work?',
    'Tips for onboarding new staff users',
    'Summarize system-wide KPIs I should watch',
  ],
  warehouse_manager: [
    'How do I approve purchase requests?',
    'How do I assign tasks to staff?',
    'Explain my Analytics dashboard',
    'What is on my Operations page?',
    'How do I approve stock movements?',
    'Which reports should I run weekly?',
    'How does inventory overview work?',
    'Best practices for warehouse oversight',
  ],
  inventory_controller: [
    'How do I adjust stock levels?',
    'How do stock audits work?',
    'What triggers a low-stock alert?',
    'Explain my inventory tracking modules',
    'When should I create an adjustment?',
    'How do I read inventory reports?',
    'Difference between audit and adjustment?',
    'Tips for accurate stock counts',
  ],
  receiving_clerk: [
    'How do I record incoming shipments?',
    'How do I verify received items?',
    'How do I report damaged goods?',
    'What documents can I print?',
    'What if shipment quantities mismatch?',
    'Walk me through receiving workflow',
    'When is a receipt marked complete?',
    'How does receiving affect inventory?',
  ],
  storekeeper: [
    'How do I store incoming products?',
    'Explain the picking workflow',
    'How does packing work?',
    'How do I transfer stock between locations?',
    'How do I log stock movements?',
    'What tasks might a manager assign me?',
    'Best practices for floor organization',
    'Pick vs pack — what is the difference?',
  ],
  shipping_clerk: [
    'How do I process outgoing orders?',
    'How do I prepare a shipment?',
    'What shipping documents are available?',
    'How do I track deliveries?',
    'Order status: ready vs shipped?',
    'Walk me through outbound workflow',
    'How do customers track shipments?',
    'Tips for accurate dispatch',
  ],
  procurement_officer: [
    'How do I create a purchase request?',
    'How do PRs become purchase orders?',
    'How do I manage suppliers?',
    'Explain replenishment monitoring',
    'Who approves my purchase requests?',
    'PO status lifecycle explained',
    'When should I reorder stock?',
    'Tips for supplier relationships',
  ],
  auditor: [
    'What inventory records can I view?',
    'How do I review transactions?',
    'Explain the audit trail module',
    'What audit reports are available?',
    'Can I edit inventory as an auditor?',
    'What should I flag during an audit?',
    'How are adjustments reviewed?',
    'Compliance checklist for warehouse audits',
  ],
  supplier: [
    'How do I view purchase orders?',
    'How do I confirm a delivery?',
    'How do I update my delivery schedule?',
    'How do I submit an invoice?',
    'What PO statuses will I see?',
    'Explain the supplier portal modules',
    'When should I confirm a shipment?',
    'Tips for timely deliveries',
  ],
  customer: [
    'How do I place or view my orders?',
    'How do I track a shipment?',
    'Where do I see delivery updates?',
    'Explain my customer dashboard',
    'How do I register a new account?',
    'What order statuses exist?',
    'How long until my order ships?',
    'Who do I contact about a delivery?',
  ],
};

export const ASSISTANT_GREETINGS: Record<AssistantContextRole, string> = {
  guest: `Hi! I'm FlowAI ✨ Your guide to ${APP_NAME}. Ask about roles, demos, registration, or anything else!`,
  super_admin: 'Hello, Admin! I can help with users, system reports, and overseeing all roles.',
  warehouse_manager: 'Hey Manager! Ask me about approvals, tasks, analytics, or operations.',
  inventory_controller: 'Hi! Need help with stock, audits, adjustments, or low-stock alerts?',
  receiving_clerk: 'Welcome! I can walk you through shipments, verification, and damaged goods.',
  storekeeper: 'Hi there! Ask about storage, picking, packing, transfers, or movements.',
  shipping_clerk: 'Hello! I can help with orders, shipments, documents, and tracking.',
  procurement_officer: 'Hi! Ask about purchase requests, POs, suppliers, or replenishment.',
  auditor: 'Hello, Auditor! I can explain records, transactions, trails, and reports.',
  supplier: 'Welcome, Partner! Ask about POs, deliveries, schedules, or invoices.',
  customer: 'Hi! I can help you track orders, shipments, and your customer portal.',
};

export function getAssistantContextRole(currentRole: Role | null | undefined): AssistantContextRole {
  return currentRole ?? 'guest';
}
