import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Role } from '@/types';
import { useWmsStore } from '@/store/useWmsStore';
import {
  DEMO_ACCOUNTS,
  DEMO_PASSWORD,
  ROLE_HOME,
  ROLE_ICONS,
  ROLE_LABELS,
} from '@/lib/constants';
import { Button } from '@/components/ui';

type RoleQuickAccessProps = {
  variant?: 'dashboard' | 'login';
};

export function RoleQuickAccess({ variant = 'dashboard' }: RoleQuickAccessProps) {
  const navigate = useNavigate();
  const currentUserId = useWmsStore((s) => s.currentUserId);
  const users = useWmsStore((s) => s.users);
  const login = useWmsStore((s) => s.login);
  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) ?? null,
    [users, currentUserId]
  );

  const switchRole = (username: string, role: Role) => {
    const result = login(username, DEMO_PASSWORD);
    if (result.ok) navigate(ROLE_HOME[role]);
  };

  const title = variant === 'login' ? 'Quick Demo Login' : 'Quick Role Access';
  const description =
    variant === 'login'
      ? 'One-click staff & demo sign-in (password: password)'
      : 'Switch demo role — shared warehouse data across all dashboards.';

  return (
    <div className={`${variant === 'dashboard' ? 'mt-4 overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-md shadow-orange-100 sm:mt-6' : ''}`}>
      {variant === 'dashboard' && (
        <div className="border-b border-orange-100 bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-white sm:px-5">
          <h3 className="text-sm font-bold sm:text-base">{title}</h3>
        </div>
      )}
      <div className={variant === 'dashboard' ? 'p-4 sm:p-5' : ''}>
        {variant === 'login' && <p className="mb-1 text-sm font-bold text-orange-900">{title}</p>}
        <p className="mb-3 text-xs text-orange-600/80">{description}</p>
        <div className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5">
          {DEMO_ACCOUNTS.map((account) => {
            const isActive = currentUser?.username === account.username;
            return (
              <Button
                key={account.role}
                type="button"
                variant={isActive ? 'primary' : 'outline'}
                size="sm"
                disabled={variant === 'dashboard' && isActive}
                onClick={() => switchRole(account.username, account.role)}
                className="h-auto min-h-[44px] flex-col gap-0.5 px-1.5 py-2 text-center sm:gap-1 sm:px-2 sm:py-2.5"
              >
                <span className="text-sm leading-none sm:text-base">{ROLE_ICONS[account.role]}</span>
                <span className="line-clamp-2 text-[9px] leading-tight sm:text-[10px]">{ROLE_LABELS[account.role].split(' ')[0]}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
