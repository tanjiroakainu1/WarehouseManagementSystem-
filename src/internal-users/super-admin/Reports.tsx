import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table, StatCard } from '@/components/ui';
import { superAdminNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsData } from '@/hooks/useWmsData';
import { useWmsStore } from '@/store/useWmsStore';

export default function SuperAdminReports() {
  const { stats } = useWmsData();
  const auditLogs = useWmsStore((s) => s.auditLogs);
  const users = useWmsStore((s) => s.users);
  const recent = [...auditLogs].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 50);

  const userName = (id: number | null) => (id ? users.find((u) => u.id === id)?.fullName ?? '—' : 'System');

  return (
    <ProtectedRoute roles={['super_admin']}>
      <AppLayout navItems={superAdminNav} title="System Reports">
        <div className="wms-stat-grid-4">
          <StatCard icon="📦" value={stats.totalStock} label="Total Stock" color="blue" />
          <StatCard icon="🛒" value={stats.pendingOrders} label="Pending Orders" color="orange" />
          <StatCard icon="📥" value={stats.pendingReceipts} label="Pending Receipts" color="cyan" />
          <StatCard icon="⚠️" value={stats.lowStock} label="Low Stock Items" color="red" />
        </div>
        <Card>
          <CardHeader title="Recent System Activity" />
          <CardBody>
            <Table headers={['Date', 'User', 'Action', 'Entity', 'Details']}>
              {recent.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{formatDate(log.createdAt)}</td>
                  <td className="px-4 py-3">{userName(log.userId)}</td>
                  <td className="px-4 py-3 font-mono text-xs">{log.action}</td>
                  <td className="px-4 py-3">{log.entityType ?? '—'}{log.entityId ? ` #${log.entityId}` : ''}</td>
                  <td className="px-4 py-3 text-slate-600">{log.details ?? '—'}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
