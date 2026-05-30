import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody } from '@/components/ui';
import { superAdminNav } from '@/lib/constants';
import { useWmsData } from '@/hooks/useWmsData';
import { useWmsStore } from '@/store/useWmsStore';

export default function SuperAdminDashboard() {
  const { stats } = useWmsData();
  const users = useWmsStore((s) => s.users);
  const auditLogs = useWmsStore((s) => s.auditLogs);

  return (
    <ProtectedRoute roles={['super_admin']}>
      <AppLayout navItems={superAdminNav} title="Super Admin Dashboard">
        <div className="wms-stat-grid-4">
          <StatCard icon="👥" value={users.length} label="Total Users" color="blue" />
          <StatCard icon="📦" value={stats.totalProducts} label="Active Products" color="green" />
          <StatCard icon="📊" value={stats.totalStock} label="Total Stock Units" color="cyan" />
          <StatCard icon="🔔" value={auditLogs.length} label="Audit Log Entries" color="purple" />
        </div>
        <Card>
          <CardHeader title="System Overview" />
          <CardBody>
            <p className="text-sm text-slate-600">
              Welcome to PrimeFlow WMS. Manage system users, review reports, and monitor warehouse activity from the sidebar.
            </p>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
