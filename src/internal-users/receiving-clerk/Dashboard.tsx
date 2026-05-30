import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody } from '@/components/ui';
import { receivingClerkNav } from '@/lib/constants';
import { useWmsData } from '@/hooks/useWmsData';
import { useWmsStore } from '@/store/useWmsStore';

export default function ReceivingClerkDashboard() {
  const { stats } = useWmsData();
  const receivingRecords = useWmsStore((s) => s.receivingRecords);
  const pending = receivingRecords.filter((r) => r.status === 'pending').length;

  return (
    <ProtectedRoute roles={['receiving_clerk']}>
      <AppLayout navItems={receivingClerkNav} title="Receiving Clerk Dashboard">
        <div className="wms-stat-grid-3">
          <StatCard icon="📥" value={pending} label="Pending Receipts" color="orange" />
          <StatCard icon="📋" value={receivingRecords.length} label="Total Receipts" color="blue" />
          <StatCard icon="🛒" value={stats.pendingPos} label="Open POs" color="cyan" />
        </div>
        <Card><CardHeader title="Receiving Desk" /><CardBody><p className="text-sm text-slate-600">Record incoming shipments, verify items, and report damaged goods.</p></CardBody></Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
