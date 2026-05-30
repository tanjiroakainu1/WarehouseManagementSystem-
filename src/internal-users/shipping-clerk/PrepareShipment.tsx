import { FormEvent, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Alert, Button, Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { shippingClerkNav } from '@/lib/constants';
import { formatMoney } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function ShippingClerkPrepareShipment() {
  const orders = useWmsStore((s) => s.orders);
  const createShipment = useWmsStore((s) => s.createShipment);
  const [orderId, setOrderId] = useState('');
  const [carrier, setCarrier] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const ready = orders.filter((o) => o.status === 'ready');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!orderId || !carrier || !trackingNumber) return;
    createShipment(Number(orderId), carrier, trackingNumber);
    setMessage('Shipment created successfully.');
    setOrderId('');
    setCarrier('');
    setTrackingNumber('');
  };

  return (
    <ProtectedRoute roles={['shipping_clerk']}>
      <AppLayout navItems={shippingClerkNav} title="Prepare Shipment">
        {message && <Alert type="success" message={message} />}
        <Card className="mb-6">
          <CardHeader title="Create Shipment" />
          <CardBody>
            <form onSubmit={handleSubmit} className="grid max-w-lg gap-4">
              <div>
                <label className="mb-1 block text-sm font-semibold">Order</label>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={orderId} onChange={(e) => setOrderId(e.target.value)} required>
                  <option value="">Select ready order</option>
                  {ready.map((o) => <option key={o.id} value={o.id}>{o.orderNumber} — {formatMoney(o.totalAmount)}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Carrier</label>
                <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={carrier} onChange={(e) => setCarrier(e.target.value)} placeholder="e.g. FedEx, UPS" required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Tracking Number</label>
                <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} required />
              </div>
              <Button type="submit">Create Shipment</Button>
            </form>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Orders Ready to Ship" />
          <CardBody>
            {ready.length === 0 ? <EmptyState message="No orders ready for shipment." /> : (
              <Table headers={['Order #', 'Total', 'Address']}>
                {ready.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{o.orderNumber}</td>
                    <td className="px-4 py-3">{formatMoney(o.totalAmount)}</td>
                    <td className="px-4 py-3">{o.shippingAddress}</td>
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
