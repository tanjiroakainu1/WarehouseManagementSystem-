import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { shippingClerkNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function ShippingClerkDocuments() {
  const shipments = useWmsStore((s) => s.shipments);
  const orders = useWmsStore((s) => s.orders);

  return (
    <ProtectedRoute roles={['shipping_clerk']}>
      <AppLayout navItems={shippingClerkNav} title="Shipping Documents">
        <Card>
          <CardHeader title="Shipping Documents" />
          <CardBody>
            <Table headers={['Shipment #', 'Order', 'Carrier', 'Tracking', 'Shipped At']}>
              {[...shipments].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono">{s.shipmentNumber}</td>
                  <td className="px-4 py-3">{orders.find((o) => o.id === s.orderId)?.orderNumber}</td>
                  <td className="px-4 py-3">{s.carrier}</td>
                  <td className="px-4 py-3">{s.trackingNumber}</td>
                  <td className="px-4 py-3">{formatDate(s.shippedAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
