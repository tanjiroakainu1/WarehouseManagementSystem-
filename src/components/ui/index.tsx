import { ButtonHTMLAttributes, ReactNode } from 'react';

export { Card, CardHeader, CardBody } from './Card';

const variants: Record<string, string> = {
  primary: 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md shadow-orange-300/40 hover:from-orange-600 hover:to-orange-700',
  success: 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm',
  danger: 'bg-red-500 text-white hover:bg-red-600 shadow-sm',
  warning: 'bg-orange-400 text-white hover:bg-orange-500 shadow-sm',
  outline: 'border-2 border-orange-300 bg-white text-orange-700 hover:border-orange-500 hover:bg-orange-50',
};

export function Button({
  variant = 'primary', size = 'md', children, className = '', ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants; size?: 'sm' | 'md' }) {
  const sz = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2.5 text-sm';
  return (
    <button className={`inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold transition ${variants[variant]} ${sz} disabled:opacity-50 ${className}`} {...props}>
      {children}
    </button>
  );
}

const statStyles: Record<string, string> = {
  blue: 'from-orange-400 to-orange-600',
  green: 'from-emerald-400 to-emerald-600',
  orange: 'from-orange-400 to-orange-700',
  red: 'from-red-400 to-red-600',
  purple: 'from-orange-300 to-orange-600',
  cyan: 'from-amber-400 to-orange-500',
};

export function StatCard({ icon, value, label, color }: { icon: string; value: string | number; label: string; color: string }) {
  const grad = statStyles[color] ?? statStyles.orange;
  return (
    <div className="group relative min-w-0 overflow-hidden rounded-2xl border border-orange-200 bg-white p-4 shadow-md shadow-orange-100 transition hover:shadow-lg hover:shadow-orange-200/60 sm:p-5">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${grad}`} />
      <div className="mb-1 text-xl sm:mb-2 sm:text-2xl">{icon}</div>
      <div className="truncate text-xl font-extrabold text-orange-900 sm:text-2xl">{value}</div>
      <div className="mt-1 line-clamp-2 text-xs font-medium text-orange-600/70 sm:text-sm">{label}</div>
    </div>
  );
}

export function EmptyState({ icon = '📭', message }: { icon?: string; message: string }) {
  return <div className="py-12 text-center text-orange-700/60"><div className="mb-3 text-4xl">{icon}</div><p>{message}</p></div>;
}

export function Alert({ type, message }: { type: 'success' | 'danger' | 'info'; message: string }) {
  const cls = {
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    danger: 'bg-red-50 text-red-800 border-red-200',
    info: 'bg-orange-50 text-orange-900 border-orange-200',
  };
  return <div className={`mb-4 rounded-xl border px-4 py-3 text-sm font-medium ${cls[type]}`}>{message}</div>;
}

export function Table({ headers, children }: { headers: string[]; children: ReactNode }) {
  return (
    <div className="wms-table-wrap">
      <div className="min-w-[540px] overflow-hidden rounded-xl border border-orange-200 sm:min-w-0">
        <table className="w-full text-sm">
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h} className="whitespace-nowrap border-b border-orange-200 bg-orange-50 px-3 py-2.5 text-left text-[10px] font-bold uppercase tracking-wide text-orange-900 sm:px-4 sm:py-3 sm:text-xs">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-orange-50">{children}</tbody>
        </table>
      </div>
    </div>
  );
}
