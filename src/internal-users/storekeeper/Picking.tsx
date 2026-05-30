import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Button, Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { storekeeperNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function StorekeeperPicking() {
  const orders = useWmsStore((s) => s.orders);
  const orderItems = useWmsStore((s) => s.orderItems);
  const products = useWmsStore((s) => s.products);
  const pickOrder = useWmsStore((s) => s.pickOrder);

  const toPick = orders.filter((o) => o.status === 'pending');

  return (
    <ProtectedRoute roles={['storekeeper']}>
      <AppLayout navItems={storekeeperNav} title="Pick Orders">
        {toPick.length === 0 ? (
          <Card><CardBody><EmptyState message="No orders awaiting picking." /></CardBody></Card>
        ) : toPick.map((o) => (
          <Card key={o.id} className="mb-4">
            <CardHeader title={o.orderNumber} action={<Button size="sm" variant="success" onClick={() => pickOrder(o.id)}>Pick Order</Button>} />
            <CardBody>
              <p className="mb-3 text-sm text-slate-600">{o.shippingAddress} · <Badge status={o.status} /> · {formatDate(o.createdAt)}</p>
              <Table headers={['Product', 'Quantity', 'Picked']}>
                {orderItems.filter((i) => i.orderId === o.id).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{products.find((p) => p.id === item.productId)?.name}</td>
                    <td className="px-4 py-3">{item.quantity}</td>
                    <td className="px-4 py-3">{item.pickedQty}</td>
                  </tr>
                ))}
              </Table>
            </CardBody>
          </Card>
        ))}
      </AppLayout>
    </ProtectedRoute>
  );
}
