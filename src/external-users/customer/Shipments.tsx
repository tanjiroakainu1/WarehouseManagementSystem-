import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { customerNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function CustomerShipments() {
  const user = useWmsStore((s) => s.getCurrentUser());
  const orders = useWmsStore((s) => s.orders);
  const shipments = useWmsStore((s) => s.shipments);
  const myOrderIds = orders.filter((o) => o.customerId === user?.id).map((o) => o.id);
  const myShipments = shipments.filter((s) => myOrderIds.includes(s.orderId));

  return (
    <ProtectedRoute roles={['customer']}>
      <AppLayout navItems={customerNav} title="Shipments">
        <Card>
          <CardHeader title="My Shipments" />
          <CardBody>
            {myShipments.length === 0 ? <EmptyState message="No shipments yet." /> : (
              <Table headers={['Shipment #', 'Order', 'Carrier', 'Tracking', 'Status', 'Shipped']}>
                {myShipments.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{s.shipmentNumber}</td>
                    <td className="px-4 py-3">{orders.find((o) => o.id === s.orderId)?.orderNumber}</td>
                    <td className="px-4 py-3">{s.carrier}</td>
                    <td className="px-4 py-3 font-mono text-xs">{s.trackingNumber}</td>
                    <td className="px-4 py-3"><Badge status={s.status} /></td>
                    <td className="px-4 py-3">{formatDate(s.shippedAt)}</td>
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
