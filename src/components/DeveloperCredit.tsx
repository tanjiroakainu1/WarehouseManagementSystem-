import { APP_NAME, DEVELOPER } from '@/lib/brand';

type DeveloperCreditProps = {
  variant?: 'footer' | 'sidebar' | 'auth' | 'splash' | 'hero';
  className?: string;
};

export function DeveloperCredit({ variant = 'footer', className = '' }: DeveloperCreditProps) {
  if (variant === 'sidebar') {
    return (
      <div className={`mb-2 overflow-hidden rounded-xl border border-orange-500/30 bg-gradient-to-br from-orange-900/80 to-orange-950/90 p-3 ${className}`}>
        <div className="dev-shimmer mb-2 h-px w-full" />
        <div className="flex items-center gap-2.5">
          <div className="dev-avatar flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-400 to-orange-600 text-xs font-black shadow-lg shadow-orange-900/50">
            {DEVELOPER.initials}
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-orange-300/80">Developer</p>
            <p className="truncate text-xs font-bold text-white">{DEVELOPER.name}</p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'splash') {
    return (
      <div className={`mt-8 text-center ${className}`}>
        <div className="dev-avatar mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-sm font-black shadow-xl shadow-orange-950/50">
          {DEVELOPER.initials}
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-orange-200/80">Developed by</p>
        <p className="mt-1 bg-gradient-to-r from-orange-200 via-white to-orange-200 bg-clip-text text-lg font-extrabold text-transparent">
          {DEVELOPER.name}
        </p>
        <p className="mt-1 text-xs text-orange-200/70">{DEVELOPER.role} · {APP_NAME}</p>
      </div>
    );
  }

  if (variant === 'auth') {
    return (
      <div className={`dev-credit-border mt-6 overflow-hidden rounded-2xl bg-white/10 p-[1px] backdrop-blur ${className}`}>
        <div className="rounded-2xl bg-orange-950/50 px-4 py-4 text-center text-white sm:px-6">
          <div className="dev-avatar mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 text-sm font-black shadow-lg">
            {DEVELOPER.initials}
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-200">Crafted by</p>
          <p className="mt-1 text-base font-extrabold sm:text-lg">{DEVELOPER.name}</p>
          <p className="text-xs text-orange-200/80">{DEVELOPER.role} · {APP_NAME}</p>
        </div>
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div className={`dev-credit-border mt-8 overflow-hidden rounded-2xl p-[1px] ${className}`}>
        <div className="rounded-2xl bg-white/5 px-5 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="dev-avatar flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-base font-black shadow-xl">
              {DEVELOPER.initials}
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-orange-200">Lead Developer</p>
              <p className="text-xl font-extrabold text-white">{DEVELOPER.name}</p>
              <p className="text-sm text-orange-100/80">{DEVELOPER.tagline}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <footer className={`dev-credit-border mt-8 overflow-hidden rounded-2xl p-[1px] sm:mt-10 ${className}`}>
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-orange-50/80 to-white px-4 py-5 sm:px-6 sm:py-6">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-orange-200/40 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-orange-300/30 blur-2xl" />

        <div className="relative flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center">
            <div className="dev-avatar flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 text-base font-black text-white shadow-lg shadow-orange-300/40">
              {DEVELOPER.initials}
            </div>
            <div>
              <p className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-500 sm:justify-start">
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" />
                Developed with passion
              </p>
              <p className="mt-0.5 text-lg font-extrabold text-orange-950 sm:text-xl">{DEVELOPER.name}</p>
              <p className="text-sm font-medium text-orange-600/80">{DEVELOPER.role} · {APP_NAME}</p>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <p className="inline-block rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
              {APP_NAME}
            </p>
            <p className="mt-2 text-xs text-orange-500/80">© {DEVELOPER.year} {APP_NAME}</p>
            <p className="mt-1 text-[10px] text-orange-400">All roles · All dashboards · One vision</p>
          </div>
        </div>

        <div className="dev-shimmer relative mt-4 h-px w-full opacity-60" />
        <p className="relative mt-3 text-center text-[10px] font-medium text-orange-400/90">
          {DEVELOPER.tagline} — built for warehouse excellence across every role
        </p>
      </div>
    </footer>
  );
}
