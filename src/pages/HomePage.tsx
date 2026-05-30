import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { DeveloperCredit } from '@/components/DeveloperCredit';
import { PublicHeader } from '@/components/layout/PublicHeader';
import { RoleQuickAccess } from '@/components/RoleQuickAccess';
import { Button } from '@/components/ui';
import { APP_NAME, APP_TAGLINE } from '@/lib/brand';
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
  ROLE_TYPE,
  ROUTES,
} from '@/lib/constants';
import { ROLE_DESCRIPTIONS } from '@/lib/profileStats';
import { useWmsData } from '@/hooks/useWmsData';
import { useWmsStore } from '@/store/useWmsStore';
import type { Role } from '@/types';

const HIGHLIGHTS = [
  { icon: '📦', title: 'Live Inventory', text: 'Real-time stock levels, audits, adjustments, and low-stock alerts across every zone.' },
  { icon: '🔄', title: 'End-to-End Flow', text: 'Procurement → receiving → storage → picking → shipping — one connected warehouse pipeline.' },
  { icon: '📈', title: 'Role Analytics', text: 'Charts and KPIs tailored to each role — from manager analytics to auditor compliance views.' },
  { icon: '🤝', title: 'External Portals', text: 'Dedicated supplier and customer experiences with orders, deliveries, and tracking.' },
];

type RoleFilter = 'all' | 'internal' | 'external';

function RoleCard({ role, onTryDemo }: { role: Role; onTryDemo: (role: Role) => void }) {
  const modules = getRoleModules(role);
  const demo = DEMO_ACCOUNTS.find((a) => a.role === role);
  const isExternal = ROLE_TYPE[role] === 'external';

  return (
    <article
      id={`role-${role}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-md shadow-orange-100 transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-lg hover:shadow-orange-200/60"
    >
      <div className={`border-b px-4 py-4 sm:px-5 ${isExternal ? 'bg-gradient-to-r from-orange-400 to-amber-500' : 'bg-gradient-to-r from-orange-500 to-orange-600'} text-white`}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 text-xl backdrop-blur">{ROLE_ICONS[role]}</span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-orange-100">{isExternal ? 'External Portal' : 'Internal Role'}</p>
              <h3 className="text-base font-extrabold sm:text-lg">{ROLE_LABELS[role]}</h3>
            </div>
          </div>
          <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold">{modules.length} modules</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-orange-50/95">{ROLE_DESCRIPTIONS[role]}</p>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-orange-500">Key capabilities</p>
        <ul className="mb-4 flex flex-wrap gap-1.5">
          {PERMISSION_MATRIX[role].map((cap) => (
            <li key={cap} className="rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-medium text-orange-800 ring-1 ring-orange-100">
              {cap}
            </li>
          ))}
        </ul>

        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-orange-500">System modules</p>
        <ul className="mb-5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {modules.map((mod) => (
            <li key={mod.key} className="flex items-center gap-2 rounded-lg bg-orange-50/80 px-2.5 py-2 text-xs font-medium text-orange-900">
              <span className="shrink-0">{mod.icon}</span>
              <span className="truncate">{mod.label}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-2 sm:flex-row">
          <Button type="button" className="flex-1" onClick={() => onTryDemo(role)}>
            Try Demo {demo ? `(${demo.username})` : ''}
          </Button>
          <Link to={ROUTES.login} className="flex-1">
            <Button type="button" variant="outline" className="w-full">Sign In</Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const { currentUser } = useWmsData();
  const login = useWmsStore((s) => s.login);
  const [filter, setFilter] = useState<RoleFilter>('all');

  const moduleCount = useMemo(
    () => ALL_ROLES.reduce((sum, role) => sum + getRoleModules(role).length, 0),
    []
  );

  const filteredRoles = useMemo(() => {
    if (filter === 'internal') return INTERNAL_ROLES;
    if (filter === 'external') return ALL_ROLES.filter((r) => ROLE_TYPE[r] === 'external');
    return ALL_ROLES;
  }, [filter]);

  if (currentUser) return <Navigate to={ROLE_HOME[currentUser.role]} replace />;

  const tryRole = (role: Role) => {
    const account = DEMO_ACCOUNTS.find((a) => a.role === role);
    if (!account) return;
    const result = login(account.username, DEMO_PASSWORD);
    if (result.ok) navigate(ROLE_HOME[role]);
  };

  return (
    <div className="min-h-screen min-h-[100dvh] bg-orange-50">
      <PublicHeader variant="home" />

      {/* Hero */}
      <section className="candy-gradient-bg relative overflow-hidden px-3 py-12 text-white safe-px sm:px-6 sm:py-16 lg:py-20">
        <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-orange-300/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-4 inline-block rounded-full bg-orange-500/30 px-3 py-1 text-xs font-bold uppercase tracking-widest text-orange-100">
              {APP_TAGLINE}
            </p>
            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              One warehouse platform.
              <span className="block text-orange-200">Ten powerful roles.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-orange-100/90 sm:text-lg">
              {APP_NAME} connects every person in your supply chain — from super admin to customer — with dedicated dashboards, modules, and analytics built for how they work.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to={ROUTES.login}>
                <Button className="w-full px-8 py-3 text-base sm:w-auto">Sign In to {APP_NAME}</Button>
              </Link>
              <a href="#roles">
                <Button variant="outline" className="w-full border-orange-300/50 bg-white/10 text-white hover:bg-white/20 sm:w-auto">
                  Explore All Roles
                </Button>
              </a>
            </div>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-orange-500/20 px-3 py-1.5 text-xs font-medium text-orange-100">
              <span>✨</span> Try <strong>FlowAI</strong> — floating assistant bottom-right · ask anything about the system
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {[
              { value: '10', label: 'User Roles' },
              { value: `${moduleCount}+`, label: 'Modules' },
              { value: 'Live', label: 'Charts & KPIs' },
              { value: 'Demo', label: 'One-Click Login' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-orange-400/30 bg-orange-900/40 px-4 py-4 text-center backdrop-blur">
                <p className="text-2xl font-extrabold sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-orange-200">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-3 py-12 safe-px sm:px-6 sm:py-16">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-500">Platform Highlights</p>
          <h2 className="mt-2 text-2xl font-extrabold text-orange-950 sm:text-3xl">Built for real warehouse operations</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <div key={item.title} className="candy-card p-5 transition hover:shadow-xl hover:shadow-orange-200/60">
              <span className="text-2xl">{item.icon}</span>
              <h3 className="mt-3 font-bold text-orange-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-orange-700/80">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="scroll-mt-20 bg-gradient-to-b from-orange-100/50 to-orange-50 px-3 py-12 safe-px sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-500">Role Directory</p>
              <h2 className="mt-2 text-2xl font-extrabold text-orange-950 sm:text-3xl">What each role can do</h2>
              <p className="mt-2 max-w-2xl text-sm text-orange-700/80">
                Every role has its own dashboard, sidebar modules, permissions, and charts. Browse capabilities below or jump in with a one-click demo.
              </p>
            </div>
            <div className="flex rounded-xl border border-orange-200 bg-white p-1 shadow-sm">
              {([
                ['all', 'All Roles'],
                ['internal', 'Internal (8)'],
                ['external', 'External (2)'],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition sm:px-4 sm:text-sm ${
                    filter === key
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md'
                      : 'text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredRoles.map((role) => (
              <RoleCard key={role} role={role} onTryDemo={tryRole} />
            ))}
          </div>
        </div>
      </section>

      {/* Demo CTA */}
      <section id="demo" className="mx-auto max-w-7xl scroll-mt-20 px-3 py-12 safe-px sm:px-6 sm:py-16">
        <div className="candy-card overflow-hidden">
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-5 text-white sm:px-8">
            <h2 className="text-xl font-extrabold sm:text-2xl">Ready to explore?</h2>
            <p className="mt-1 text-sm text-orange-100">
              Use quick demo login for any role (password: <strong>password</strong>) or register as a customer.
            </p>
          </div>
          <div className="p-4 sm:p-6 md:p-8">
            <RoleQuickAccess variant="login" />
            <div className="mt-6 flex flex-col items-center gap-3 border-t border-orange-100 pt-6 sm:flex-row sm:justify-center">
              <Link to={ROUTES.login}>
                <Button className="min-w-[200px] px-8">Go to Sign In</Button>
              </Link>
              <Link to={`${ROUTES.login}?tab=register`}>
                <Button variant="outline" className="min-w-[200px]">Register as Customer</Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl">
          <DeveloperCredit variant="footer" />
        </div>
      </section>
    </div>
  );
}
