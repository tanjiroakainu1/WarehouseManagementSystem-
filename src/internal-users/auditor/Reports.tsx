import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody, Table } from '@/components/ui';
import { auditorNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function AuditorReports() {
  const stockAudits = useWmsStore((s) => s.stockAudits);
  const stockAdjustments = useWmsStore((s) => s.stockAdjustments);
  const auditLogs = useWmsStore((s) => s.auditLogs);

  return (
    <ProtectedRoute roles={['auditor']}>
      <AppLayout navItems={auditorNav} title="Audit Reports">
        <div className="wms-stat-grid-3">
          <StatCard icon="🔍" value={stockAudits.length} label="Stock Audits" color="blue" />
          <StatCard icon="🔧" value={stockAdjustments.length} label="Adjustments" color="orange" />
          <StatCard icon="📋" value={auditLogs.length} label="Log Entries" color="purple" />
        </div>
        <Card>
          <CardHeader title="Completed Audits" />
          <CardBody>
            <Table headers={['Audit #', 'Status', 'Started', 'Completed']}>
              {stockAudits.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{a.auditNumber}</td>
                  <td className="px-4 py-3">{a.status}</td>
                  <td className="px-4 py-3">{formatDate(a.startedAt)}</td>
                  <td className="px-4 py-3">{formatDate(a.completedAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
