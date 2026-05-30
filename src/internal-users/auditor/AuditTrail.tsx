import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { auditorNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function AuditorAuditTrail() {
  const auditLogs = useWmsStore((s) => s.auditLogs);
  const users = useWmsStore((s) => s.users);
  const recent = [...auditLogs].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <ProtectedRoute roles={['auditor']}>
      <AppLayout navItems={auditorNav} title="Audit Trail">
        <Card>
          <CardHeader title="System Audit Trail" />
          <CardBody>
            <Table headers={['Date', 'User', 'Action', 'Entity', 'Details']}>
              {recent.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{formatDate(log.createdAt)}</td>
                  <td className="px-4 py-3">{log.userId ? users.find((u) => u.id === log.userId)?.fullName : 'System'}</td>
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
