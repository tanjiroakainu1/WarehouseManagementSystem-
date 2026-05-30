import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { NavItem } from '@/types';
import { APP_TAGLINE } from '@/lib/brand';
import { ROLE_LABELS, ROLE_PROFILE } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsData } from '@/hooks/useWmsData';
import { RoleQuickAccess } from '@/components/RoleQuickAccess';
import { RoleCharts } from '@/components/charts/RoleCharts';
import { DeveloperCredit } from '@/components/DeveloperCredit';

export function AppLayout({ navItems, title, children }: { navItems: NavItem[]; title: string; children: React.ReactNode }) {
  const { currentUser, unreadNotifications, markNotificationRead, logout } = useWmsData();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
    setNotifOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('sidebar-open', sidebarOpen);
    return () => document.body.classList.remove('sidebar-open');
  }, [sidebarOpen]);

  if (!currentUser) return null;

  const isDashboard = location.pathname.endsWith('/dashboard');

  return (
    <div className="flex min-h-screen min-h-[100dvh] w-full overflow-x-hidden bg-gradient-to-b from-orange-50 via-orange-50/50 to-orange-100/30">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-orange-950/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(100vw-2.5rem,16rem)] max-w-[85vw] flex-col bg-gradient-to-b from-orange-950 via-orange-900 to-orange-800 text-white shadow-xl shadow-orange-900/30 transition-transform duration-300 ease-out lg:w-64 lg:max-w-none lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-orange-700/50 px-4 py-4 sm:px-5 sm:py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 text-sm font-extrabold shadow-lg">PF</div>
            <div className="min-w-0">
              <strong className="block truncate text-sm">PrimeFlow</strong>
              <small className="text-xs text-orange-200">{APP_TAGLINE}</small>
            </div>
          </div>
          <button type="button" className="rounded-lg p-2 text-orange-200 hover:bg-orange-800/60 lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close">✕</button>
        </div>

        <Link
          to={ROLE_PROFILE[currentUser.role]}
          onClick={() => setSidebarOpen(false)}
          className="mx-3 mt-3 flex min-w-0 items-center gap-3 rounded-xl border border-orange-600/40 bg-orange-800/40 p-3 transition hover:bg-orange-700/50"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 font-bold">{currentUser.fullName[0]}</div>
          <div className="min-w-0">
            <strong className="block truncate text-xs">{currentUser.fullName}</strong>
            <small className="block truncate text-xs text-orange-200">{ROLE_LABELS[currentUser.role]}</small>
          </div>
        </Link>

        <nav className="flex-1 space-y-0.5 overflow-y-auto overscroll-contain p-3">
          {navItems.map((item) => (
            <Link
              key={item.key}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex min-h-[44px] items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition ${location.pathname === item.path ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md' : 'text-orange-100 hover:bg-orange-800/60 hover:text-white'}`}
            >
              <span className="shrink-0 text-base">{item.icon}</span>
              <span className="truncate">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="safe-pb border-t border-orange-700/50 p-3">
          <DeveloperCredit variant="sidebar" />
          <button
            onClick={() => { logout(); window.location.href = '/'; }}
            className="flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-orange-200 hover:bg-red-900/30 hover:text-red-200"
          >
            ⏻ Sign Out
          </button>
        </div>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col lg:ml-64">
        <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-orange-200 bg-white/90 px-3 py-3 backdrop-blur-md safe-px sm:gap-4 sm:px-6 sm:py-4">
          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-lg text-orange-600 hover:bg-orange-100 lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
          <h1 className="min-w-0 flex-1 truncate text-base font-bold text-orange-900 sm:text-lg">{title}</h1>
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-lg hover:bg-orange-100"
              aria-label="Notifications"
            >
              🔔
              {unreadNotifications.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">
                  {unreadNotifications.length}
                </span>
              )}
            </button>
            {notifOpen && (
              <>
                <button type="button" className="fixed inset-0 z-40" aria-label="Close notifications" onClick={() => setNotifOpen(false)} />
                <div className="absolute right-0 z-50 mt-2 w-[min(calc(100vw-1.5rem),20rem)] rounded-2xl border border-orange-200 bg-white shadow-xl shadow-orange-200/50 sm:w-80">
                  <div className="border-b border-orange-100 bg-orange-50 px-4 py-3 font-bold text-orange-900">Notifications</div>
                  <div className="max-h-[60vh] overflow-y-auto overscroll-contain">
                    {unreadNotifications.length === 0 ? (
                      <div className="p-4 text-center text-sm text-orange-600/70">No new notifications</div>
                    ) : (
                      unreadNotifications.map((n) => (
                        <Link
                          key={n.id}
                          to={n.link ?? '#'}
                          onClick={() => { markNotificationRead(n.id); setNotifOpen(false); }}
                          className="block border-b border-orange-50 px-4 py-3 hover:bg-orange-50"
                        >
                          <strong className="block text-sm text-orange-900">{n.title}</strong>
                          <p className="line-clamp-2 text-xs text-orange-700/70">{n.message}</p>
                          <small className="text-xs text-orange-400">{formatDate(n.createdAt)}</small>
                        </Link>
                      ))
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </header>

        <div className="safe-px safe-pb wms-page flex-1 p-3 sm:p-4 md:p-6">
          {children}
          <RoleCharts role={currentUser.role} />
          {isDashboard && <RoleQuickAccess />}
          <DeveloperCredit variant="footer" />
        </div>
      </main>
    </div>
  );
}
