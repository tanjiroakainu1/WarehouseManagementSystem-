import { Navigate } from 'react-router-dom';
import type { Role } from '@/types';
import { ROLE_HOME, ROUTES } from '@/lib/constants';
import { useWmsData } from '@/hooks/useWmsData';

export function ProtectedRoute({ roles, children }: { roles?: Role[]; children: React.ReactNode }) {
  const { currentUser } = useWmsData();
  if (!currentUser) return <Navigate to={ROUTES.login} replace />;
  if (roles && !roles.includes(currentUser.role)) return <Navigate to={ROLE_HOME[currentUser.role]} replace />;
  return <>{children}</>;
}
