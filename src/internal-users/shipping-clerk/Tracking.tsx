import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { shippingClerkNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';
type UpdatableStatus = 'in_transit' | 'delivered' | 'returned';

export default function ShippingClerkTracking() {
  const shipments = useWmsStore((s) => s.shipments);
  const orders = useWmsStore((s) => s.orders);
  const updateShipmentStatus = useWmsStore((s) => s.updateShipmentStatus);

  const statuses: UpdatableStatus[] = ['in_transit', 'delivered', 'returned'];

  return (
    <ProtectedRoute roles={['shipping_clerk']}>
      <AppLayout navItems={shippingClerkNav} title="Track Deliveries">
        <Card>
          <CardHeader title="Active Shipments" />
          <CardBody>
            <Table headers={['Shipment #', 'Order', 'Carrier', 'Tracking', 'Status', 'Update Status', 'Shipped']}>
              {[...shipments].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{s.shipmentNumber}</td>
                  <td className="px-4 py-3">{orders.find((o) => o.id === s.orderId)?.orderNumber}</td>
                  <td className="px-4 py-3">{s.carrier}</td>
                  <td className="px-4 py-3 font-mono text-xs">{s.trackingNumber}</td>
                  <td className="px-4 py-3"><Badge status={s.status} /></td>
                  <td className="px-4 py-3">
                    {s.status !== 'delivered' && s.status !== 'returned' && (
                      <select className="rounded-lg border border-slate-200 px-2 py-1 text-sm" defaultValue="" onChange={(e) => { if (e.target.value) updateShipmentStatus(s.id, e.target.value as UpdatableStatus); e.target.value = ''; }}>
                        <option value="">Update…</option>
                        {statuses.map((st) => <option key={st} value={st}>{st.replace('_', ' ')}</option>)}
                      </select>
                    )}
                  </td>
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
