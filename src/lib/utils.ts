export function generateNumber(prefix: string): string {
  return `${prefix}-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

export function formatDate(date: string | null | undefined): string {
  if (!date) return '—';
  return new Date(date).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function formatMoney(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function now(): string {
  return new Date().toISOString();
}

const badgeMap: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  approved: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-red-100 text-red-800',
  completed: 'bg-emerald-100 text-emerald-800',
  in_progress: 'bg-cyan-100 text-cyan-800',
  active: 'bg-emerald-100 text-emerald-800',
  inactive: 'bg-slate-100 text-slate-600',
  sent: 'bg-cyan-100 text-cyan-800',
  confirmed: 'bg-blue-100 text-blue-800',
  received: 'bg-emerald-100 text-emerald-800',
  shipped: 'bg-cyan-100 text-cyan-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  picking: 'bg-amber-100 text-amber-800',
  packing: 'bg-amber-100 text-amber-800',
  ready: 'bg-blue-100 text-blue-800',
  discrepancy: 'bg-red-100 text-red-800',
  verified: 'bg-cyan-100 text-cyan-800',
  draft: 'bg-slate-100 text-slate-600',
  cancelled: 'bg-red-100 text-red-800',
  preparing: 'bg-amber-100 text-amber-800',
  in_transit: 'bg-cyan-100 text-cyan-800',
  dispatched: 'bg-cyan-100 text-cyan-800',
  submitted: 'bg-cyan-100 text-cyan-800',
  paid: 'bg-emerald-100 text-emerald-800',
  reported: 'bg-amber-100 text-amber-800',
  low: 'bg-slate-100 text-slate-600',
  medium: 'bg-blue-100 text-blue-800',
  high: 'bg-amber-100 text-amber-800',
  urgent: 'bg-red-100 text-red-800',
};

export function badgeClass(status: string): string {
  return badgeMap[status] ?? 'bg-slate-100 text-slate-600';
}

export function capitalize(s: string): string {
  return s.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
