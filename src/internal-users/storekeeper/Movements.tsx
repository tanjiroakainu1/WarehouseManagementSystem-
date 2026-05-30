import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { storekeeperNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function StorekeeperMovements() {
  const stockMovements = useWmsStore((s) => s.stockMovements);
  const products = useWmsStore((s) => s.products);
  const locations = useWmsStore((s) => s.locations);
  const currentUser = useWmsStore((s) => s.getCurrentUser());

  const mine = stockMovements.filter((m) => m.requestedBy === currentUser?.id);

  return (
    <ProtectedRoute roles={['storekeeper']}>
      <AppLayout navItems={storekeeperNav} title="Stock Movements">
        <Card>
          <CardHeader title="My Movement Requests" />
          <CardBody>
            <Table headers={['Movement #', 'Product', 'Qty', 'From', 'To', 'Status', 'Date']}>
              {[...mine].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((m) => (
                <tr key={m.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{m.movementNumber}</td>
                  <td className="px-4 py-3">{products.find((p) => p.id === m.productId)?.name}</td>
                  <td className="px-4 py-3">{m.quantity}</td>
                  <td className="px-4 py-3">{locations.find((l) => l.id === m.fromLocationId)?.binCode ?? '—'}</td>
                  <td className="px-4 py-3">{locations.find((l) => l.id === m.toLocationId)?.binCode ?? '—'}</td>
                  <td className="px-4 py-3"><Badge status={m.status} /></td>
                  <td className="px-4 py-3">{formatDate(m.createdAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
