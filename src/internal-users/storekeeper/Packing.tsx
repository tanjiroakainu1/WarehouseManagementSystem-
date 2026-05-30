import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Button, Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { storekeeperNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function StorekeeperPacking() {
  const orders = useWmsStore((s) => s.orders);
  const markPacked = useWmsStore((s) => s.markPacked);
  const toPack = orders.filter((o) => o.status === 'packing');

  return (
    <ProtectedRoute roles={['storekeeper']}>
      <AppLayout navItems={storekeeperNav} title="Pack Products">
        {toPack.length === 0 ? (
          <Card><CardBody><EmptyState message="No orders awaiting packing." /></CardBody></Card>
        ) : (
          <Card>
            <CardHeader title="Orders Ready to Pack" />
            <CardBody>
              <Table headers={['Order #', 'Address', 'Status', 'Created', 'Action']}>
                {toPack.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold">{o.orderNumber}</td>
                    <td className="px-4 py-3">{o.shippingAddress}</td>
                    <td className="px-4 py-3"><Badge status={o.status} /></td>
                    <td className="px-4 py-3">{formatDate(o.createdAt)}</td>
                    <td className="px-4 py-3"><Button size="sm" variant="success" onClick={() => markPacked(o.id)}>Mark Packed</Button></td>
                  </tr>
                ))}
              </Table>
            </CardBody>
          </Card>
        )}
      </AppLayout>
    </ProtectedRoute>
  );
}
