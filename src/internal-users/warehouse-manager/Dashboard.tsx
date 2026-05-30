import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody } from '@/components/ui';
import { warehouseManagerNav } from '@/lib/constants';
import { useWmsData } from '@/hooks/useWmsData';

export default function WarehouseManagerDashboard() {
  const { stats } = useWmsData();

  return (
    <ProtectedRoute roles={['warehouse_manager']}>
      <AppLayout navItems={warehouseManagerNav} title="Warehouse Manager Dashboard">
        <div className="wms-stat-grid-4">
          <StatCard icon="📋" value={stats.pendingOrders} label="Pending Orders" color="orange" />
          <StatCard icon="✅" value={stats.pendingMovements} label="Pending Movements" color="blue" />
          <StatCard icon="📝" value={stats.activeTasks} label="Active Tasks" color="purple" />
          <StatCard icon="⚠️" value={stats.lowStock} label="Low Stock Alerts" color="red" />
        </div>
        <Card>
          <CardHeader title="Operations Center" />
          <CardBody>
            <p className="text-sm text-slate-600">Monitor warehouse operations, approve movements and purchase requests, assign tasks, and review analytics.</p>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
