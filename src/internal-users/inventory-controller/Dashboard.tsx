import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody } from '@/components/ui';
import { inventoryControllerNav } from '@/lib/constants';
import { useWmsData } from '@/hooks/useWmsData';

export default function InventoryControllerDashboard() {
  const { stats } = useWmsData();

  return (
    <ProtectedRoute roles={['inventory_controller']}>
      <AppLayout navItems={inventoryControllerNav} title="Inventory Controller Dashboard">
        <div className="wms-stat-grid-4">
          <StatCard icon="📦" value={stats.totalProducts} label="Active Products" color="blue" />
          <StatCard icon="📊" value={stats.totalStock} label="Total Stock" color="green" />
          <StatCard icon="⚠️" value={stats.lowStock} label="Low Stock Items" color="red" />
          <StatCard icon="🔍" value={stats.pendingReceipts} label="Pending Receipts" color="orange" />
        </div>
        <Card>
          <CardHeader title="Inventory Control" />
          <CardBody><p className="text-sm text-slate-600">Track stock, perform adjustments, conduct audits, and monitor low-stock alerts.</p></CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
