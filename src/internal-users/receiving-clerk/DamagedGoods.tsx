import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { receivingClerkNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function ReceivingClerkDamagedGoods() {
  const damagedGoods = useWmsStore((s) => s.damagedGoods);
  const products = useWmsStore((s) => s.products);
  const users = useWmsStore((s) => s.users);

  return (
    <ProtectedRoute roles={['receiving_clerk']}>
      <AppLayout navItems={receivingClerkNav} title="Damaged Goods">
        <Card>
          <CardHeader title="Damaged Goods Reports" />
          <CardBody>
            {damagedGoods.length === 0 ? <EmptyState message="No damaged goods reported." /> : (
              <Table headers={['Product', 'Qty', 'Reason', 'Reported By', 'Status', 'Date']}>
                {[...damagedGoods].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{products.find((p) => p.id === d.productId)?.name}</td>
                    <td className="px-4 py-3">{d.quantity}</td>
                    <td className="px-4 py-3">{d.reason}</td>
                    <td className="px-4 py-3">{users.find((u) => u.id === d.reportedBy)?.fullName}</td>
                    <td className="px-4 py-3"><Badge status={d.status} /></td>
                    <td className="px-4 py-3">{formatDate(d.createdAt)}</td>
                  </tr>
                ))}
              </Table>
            )}
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
