import { Link, useLocation } from 'react-router-dom';
import { APP_NAME, APP_TAGLINE } from '@/lib/brand';
import { ROUTES } from '@/lib/constants';
import { Button } from '@/components/ui';

type PublicHeaderProps = {
  variant?: 'home' | 'auth';
};

export function PublicHeader({ variant = 'home' }: PublicHeaderProps) {
  const location = useLocation();
  const onHome = location.pathname === ROUTES.home;

  return (
    <header className="sticky top-0 z-50 border-b border-orange-400/20 bg-orange-950/80 backdrop-blur-md safe-px">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:px-6 sm:py-4">
        <Link to={ROUTES.home} className="flex min-w-0 items-center gap-2.5 text-white">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 text-sm font-extrabold shadow-lg">
            PF
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold sm:text-base">{APP_NAME}</p>
            <p className="hidden text-[10px] font-medium text-orange-200/80 sm:block">{APP_TAGLINE}</p>
          </div>
        </Link>

        {variant === 'home' && onHome && (
          <nav className="hidden items-center gap-6 text-sm font-semibold text-orange-100 md:flex">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#roles" className="transition hover:text-white">Roles</a>
            <a href="#demo" className="transition hover:text-white">Demo</a>
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-2">
          {variant === 'auth' && (
            <Link
              to={ROUTES.home}
              className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-orange-100 transition hover:bg-orange-800/50 hover:text-white sm:inline-flex"
            >
              ← Home
            </Link>
          )}
          <Link to={ROUTES.login}>
            <Button variant="outline" size="sm" className="border-orange-300/40 bg-white/10 text-white hover:bg-white/20">
              Sign In
            </Button>
          </Link>
          <Link to={`${ROUTES.login}?tab=register`} className="hidden sm:inline-flex">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
