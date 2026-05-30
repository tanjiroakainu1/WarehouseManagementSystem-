import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useWmsData } from '@/hooks/useWmsData';
import { useWmsStore } from '@/store/useWmsStore';
import { APP_NAME, APP_TAGLINE } from '@/lib/brand';
import { ROLE_HOME, ROUTES } from '@/lib/constants';
import { RoleQuickAccess } from '@/components/RoleQuickAccess';
import { DeveloperCredit } from '@/components/DeveloperCredit';
import { PublicHeader } from '@/components/layout/PublicHeader';
import { Alert, Button } from '@/components/ui';

const inputClass = 'candy-input';

export function AuthPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, register, currentUser } = useWmsData();
  const [tab, setTab] = useState<'login' | 'register'>(() =>
    searchParams.get('tab') === 'register' ? 'register' : 'login'
  );
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) navigate(ROLE_HOME[currentUser.role], { replace: true });
  }, [currentUser, navigate]);

  if (currentUser) return null;

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const fd = new FormData(e.currentTarget);
    const result = login(String(fd.get('username')), String(fd.get('password')));
    if (result.ok) {
      const u = useWmsStore.getState().getCurrentUser();
      if (u) navigate(ROLE_HOME[u.role]);
    } else setError(result.message ?? 'Login failed');
  };

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const fd = new FormData(e.currentTarget);
    const password = String(fd.get('password'));
    const confirm = String(fd.get('confirm_password'));
    if (password !== confirm) { setError('Passwords do not match.'); return; }
    const result = register({
      username: String(fd.get('username')),
      email: String(fd.get('email')),
      password,
      fullName: String(fd.get('full_name')),
      role: 'customer',
    });
    if (result.ok) {
      setSuccess('Customer account created! You can now sign in.');
      setTab('login');
      setError('');
    } else setError(result.message ?? 'Registration failed');
  };

  return (
    <div className="candy-gradient-bg min-h-screen min-h-[100dvh]">
      <PublicHeader variant="auth" />

      <div className="px-3 py-6 safe-px safe-pb sm:px-6 sm:py-8 lg:px-8">
      {/* Mobile hero strip */}
      <div className="mx-auto mb-6 max-w-md rounded-2xl border border-orange-400/30 bg-orange-900/40 p-4 text-center text-white backdrop-blur lg:hidden">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-200">{APP_NAME}</p>
        <p className="mt-1 text-sm text-orange-100">Staff demo login below · Customers can register</p>
      </div>

      <div className="mx-auto flex min-h-0 w-full max-w-6xl flex-col items-center justify-center gap-8 lg:min-h-[calc(100vh-4rem)] lg:flex-row lg:items-center lg:gap-16">
        {/* Hero — hidden on small screens, shown beside form on large */}
        <div className="hidden w-full max-w-md text-white lg:block">
          <p className="mb-3 inline-block rounded-full bg-orange-500/30 px-3 py-1 text-xs font-bold uppercase tracking-widest text-orange-100">
            {APP_TAGLINE}
          </p>
          <h2 className="mb-4 text-4xl font-extrabold leading-tight">PrimeFlow Warehouse System</h2>
          <p className="mb-6 text-orange-100/90">
            Staff sign in with demo accounts. New users register as customers only.{' '}
            <a href={ROUTES.home} className="font-semibold text-white underline decoration-orange-300 underline-offset-2 hover:text-orange-100">
              Explore all roles on the home page →
            </a>
          </p>
          <ul className="space-y-3 text-sm text-orange-50">
            {['Live inventory & order tracking', 'Role-based dashboards with charts', 'End-to-end procurement pipeline', 'Supplier & customer portals'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs">✓</span>
                {t}
              </li>
            ))}
          </ul>
          <DeveloperCredit variant="hero" />
        </div>

        {/* Login card — always centered */}
        <div className="w-full max-w-md shrink-0">
          <div className="candy-card overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-5 text-center text-white sm:px-8 sm:py-6">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-lg font-extrabold backdrop-blur sm:h-14 sm:w-14 sm:text-xl">PF</div>
              <h1 className="text-xl font-extrabold sm:text-2xl">PrimeFlow WMS</h1>
              <p className="mt-1 text-sm text-orange-100">{APP_TAGLINE}</p>
            </div>

            <div className="p-4 sm:p-6 md:p-8">
              {error && <Alert type="danger" message={error} />}
              {success && <Alert type="success" message={success} />}

              <div className="mb-6 flex rounded-xl border border-orange-200 bg-orange-50 p-1">
                {(['login', 'register'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => { setTab(t); setError(''); setSuccess(''); }}
                    className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition ${
                      tab === t
                        ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md'
                        : 'text-orange-600 hover:bg-orange-100'
                    }`}
                  >
                    {t === 'login' ? 'Sign In' : 'Customer Register'}
                  </button>
                ))}
              </div>

              {tab === 'login' ? (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-orange-900">Username or Email</label>
                    <input name="username" required className={inputClass} placeholder="e.g. admin or customer1" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-orange-900">Password</label>
                    <input name="password" type="password" required className={inputClass} placeholder="••••••••" />
                  </div>
                  <Button type="submit" className="w-full py-3 text-base">Sign In</Button>
                  <p className="text-center text-xs text-orange-600/80">Staff & demo roles — use Quick Demo Login below</p>
                </form>
              ) : (
                <form onSubmit={handleRegister} className="space-y-3">
                  <div className="rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-medium text-orange-800">
                    🛍️ Public registration creates a <strong>Customer</strong> account only. Staff accounts are managed by administrators.
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-orange-900">Full Name</label>
                    <input name="full_name" required className={inputClass} placeholder="Your full name" />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-orange-900">Username</label>
                      <input name="username" required className={inputClass} placeholder="Choose username" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-orange-900">Email</label>
                      <input name="email" type="email" required className={inputClass} placeholder="you@email.com" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-orange-900">Password</label>
                      <input name="password" type="password" required minLength={6} className={inputClass} placeholder="Min 6 characters" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-orange-900">Confirm Password</label>
                      <input name="confirm_password" type="password" required className={inputClass} placeholder="Repeat password" />
                    </div>
                  </div>
                  <Button type="submit" className="w-full py-3 text-base">Create Customer Account</Button>
                </form>
              )}

              <div className="mt-6 border-t border-orange-100 pt-5">
                <RoleQuickAccess variant="login" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 w-full max-w-md">
        <DeveloperCredit variant="auth" />
      </div>
      </div>
    </div>
  );
}
