import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody } from '@/components/ui';
import { procurementOfficerNav } from '@/lib/constants';
import { useWmsData } from '@/hooks/useWmsData';
import { useWmsStore } from '@/store/useWmsStore';

export default function ProcurementOfficerDashboard() {
  const { stats } = useWmsData();
  const purchaseRequests = useWmsStore((s) => s.purchaseRequests);
  const pendingPR = purchaseRequests.filter((p) => p.status === 'pending').length;

  return (
    <ProtectedRoute roles={['procurement_officer']}>
      <AppLayout navItems={procurementOfficerNav} title="Procurement Dashboard">
        <div className="wms-stat-grid-3">
          <StatCard icon="📝" value={pendingPR} label="Pending PRs" color="orange" />
          <StatCard icon="🛒" value={stats.pendingPos} label="Open POs" color="blue" />
          <StatCard icon="⚠️" value={stats.lowStock} label="Low Stock Items" color="red" />
        </div>
        <Card><CardHeader title="Procurement" /><CardBody><p className="text-sm text-slate-600">Manage purchase requests, orders, suppliers, and replenishment.</p></CardBody></Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
