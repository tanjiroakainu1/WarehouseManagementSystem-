import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody } from '@/components/ui';
import { storekeeperNav } from '@/lib/constants';
import { useWmsData } from '@/hooks/useWmsData';
import { useWmsStore } from '@/store/useWmsStore';

export default function StorekeeperDashboard() {
  const { stats, currentUser } = useWmsData();
  const tasks = useWmsStore((s) => s.tasks);
  const myTasks = tasks.filter((t) => t.assignedTo === currentUser?.id && t.status !== 'completed').length;

  return (
    <ProtectedRoute roles={['storekeeper']}>
      <AppLayout navItems={storekeeperNav} title="Storekeeper Dashboard">
        <div className="wms-stat-grid-3">
          <StatCard icon="📋" value={myTasks} label="My Active Tasks" color="blue" />
          <StatCard icon="🛒" value={stats.pendingOrders} label="Orders to Process" color="orange" />
          <StatCard icon="🔄" value={stats.pendingMovements} label="Pending Movements" color="cyan" />
        </div>
        <Card><CardHeader title="Warehouse Floor" /><CardBody><p className="text-sm text-slate-600">Store products, pick orders, pack items, and manage stock transfers.</p></CardBody></Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
