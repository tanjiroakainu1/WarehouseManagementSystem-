import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Badge } from '@/components/ui/Badge';
import { Button, Card, CardHeader, CardBody, Table } from '@/components/ui';
import { superAdminNav, ROLE_LABELS } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function SuperAdminUsers() {
  const users = useWmsStore((s) => s.users);
  const currentUser = useWmsStore((s) => s.getCurrentUser());
  const updateUserStatus = useWmsStore((s) => s.updateUserStatus);

  const handleStatus = (userId: number, status: 'active' | 'inactive') => {
    const msg = status === 'active' ? 'Activate this user?' : 'Deactivate this user?';
    if (window.confirm(msg)) updateUserStatus(userId, status);
  };

  return (
    <ProtectedRoute roles={['super_admin']}>
      <AppLayout navItems={superAdminNav} title="Manage Users">
        <Card>
          <CardHeader title="All System Users" action={<span className="text-sm font-semibold text-primary">{users.length} users</span>} />
          <CardBody>
            <Table headers={['Name', 'Username', 'Email', 'Role', 'Status', 'Last Login', 'Actions']}>
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold">{u.fullName}</td>
                  <td className="px-4 py-3">{u.username}</td>
                  <td className="px-4 py-3">{u.email}</td>
                  <td className="px-4 py-3"><Badge status={u.role} /> {ROLE_LABELS[u.role]}</td>
                  <td className="px-4 py-3"><Badge status={u.status} /></td>
                  <td className="px-4 py-3">{formatDate(u.lastLogin)}</td>
                  <td className="px-4 py-3">
                    {u.id === currentUser?.id ? (
                      <Badge status="active" />
                    ) : u.status === 'active' ? (
                      <Button size="sm" variant="danger" onClick={() => handleStatus(u.id, 'inactive')}>Deactivate</Button>
                    ) : (
                      <Button size="sm" variant="success" onClick={() => handleStatus(u.id, 'active')}>Activate</Button>
                    )}
                  </td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
