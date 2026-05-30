import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody } from '@/components/ui';
import { auditorNav } from '@/lib/constants';
import { useWmsStore } from '@/store/useWmsStore';

export default function AuditorDashboard() {
  const auditLogs = useWmsStore((s) => s.auditLogs);
  const stockAdjustments = useWmsStore((s) => s.stockAdjustments);
  const pendingAdj = stockAdjustments.filter((a) => a.auditStatus === 'pending').length;

  return (
    <ProtectedRoute roles={['auditor']}>
      <AppLayout navItems={auditorNav} title="Auditor Dashboard">
        <div className="wms-stat-grid-2">
          <StatCard icon="🔍" value={auditLogs.length} label="Audit Log Entries" color="blue" />
          <StatCard icon="🔧" value={pendingAdj} label="Pending Adjustments" color="orange" />
        </div>
        <Card><CardHeader title="Read-Only Audit Access" /><CardBody><p className="text-sm text-slate-600">Review inventory records, transactions, and audit trails. No write operations available.</p></CardBody></Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
