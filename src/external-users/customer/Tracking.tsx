import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { customerNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function CustomerTracking() {
  const user = useWmsStore((s) => s.getCurrentUser());
  const orders = useWmsStore((s) => s.orders);
  const shipments = useWmsStore((s) => s.shipments);
  const myOrderIds = orders.filter((o) => o.customerId === user?.id).map((o) => o.id);
  const myShipments = shipments.filter((s) => myOrderIds.includes(s.orderId));

  return (
    <ProtectedRoute roles={['customer']}>
      <AppLayout navItems={customerNav} title="Track Delivery">
        <Card>
          <CardHeader title="Delivery Tracking" />
          <CardBody>
            {myShipments.length === 0 ? <EmptyState message="No active shipments to track." /> : (
              <div className="space-y-4">
                {myShipments.map((s) => {
                  const order = orders.find((o) => o.id === s.orderId);
                  return (
                    <div key={s.id} className="rounded-xl border border-slate-200 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <strong>{s.shipmentNumber}</strong>
                        <Badge status={s.status} />
                      </div>
                      <p className="text-sm text-slate-600">Order: {order?.orderNumber} · Carrier: {s.carrier}</p>
                      <p className="mt-1 font-mono text-sm">Tracking: {s.trackingNumber}</p>
                      <p className="mt-2 text-xs text-slate-500">Shipped: {formatDate(s.shippedAt)}{s.deliveredAt ? ` · Delivered: ${formatDate(s.deliveredAt)}` : ''}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </CardBody>
        </Card>
        {myShipments.length > 0 && (
          <Card className="mt-6">
            <CardHeader title="Summary Table" />
            <CardBody>
              <Table headers={['Shipment', 'Tracking', 'Status', 'Delivered']}>
                {myShipments.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{s.shipmentNumber}</td>
                    <td className="px-4 py-3 font-mono text-xs">{s.trackingNumber}</td>
                    <td className="px-4 py-3"><Badge status={s.status} /></td>
                    <td className="px-4 py-3">{formatDate(s.deliveredAt)}</td>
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
