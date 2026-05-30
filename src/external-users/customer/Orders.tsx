import { FormEvent, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Alert, Button, Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { customerNav } from '@/lib/constants';
import { formatDate, formatMoney } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function CustomerOrders() {
  const user = useWmsStore((s) => s.getCurrentUser());
  const products = useWmsStore((s) => s.products);
  const orders = useWmsStore((s) => s.orders);
  const createOrder = useWmsStore((s) => s.createOrder);
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [shippingAddress, setShippingAddress] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const myOrders = orders.filter((o) => o.customerId === user?.id);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    createOrder(Number(productId), Number(quantity), shippingAddress);
    setMessage('Order placed successfully.');
    setProductId('');
    setQuantity('1');
    setShippingAddress('');
  };

  return (
    <ProtectedRoute roles={['customer']}>
      <AppLayout navItems={customerNav} title="My Orders">
        {message && <Alert type="success" message={message} />}
        <Card className="mb-6">
          <CardHeader title="Place New Order" />
          <CardBody>
            <form onSubmit={handleSubmit} className="grid max-w-lg gap-4">
              <div>
                <label className="mb-1 block text-sm font-semibold">Product</label>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={productId} onChange={(e) => setProductId(e.target.value)} required>
                  <option value="">Select product</option>
                  {products.filter((p) => p.status === 'active').map((p) => (
                    <option key={p.id} value={p.id}>{p.name} — {formatMoney(p.unitPrice)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Quantity</label>
                <input type="number" min={1} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Shipping Address</label>
                <textarea className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" rows={2} value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} required />
              </div>
              <Button type="submit">Place Order</Button>
            </form>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Order History" />
          <CardBody>
            <Table headers={['Order #', 'Status', 'Total', 'Address', 'Created']}>
              {[...myOrders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((o) => (
                <tr key={o.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold">{o.orderNumber}</td>
                  <td className="px-4 py-3"><Badge status={o.status} /></td>
                  <td className="px-4 py-3">{formatMoney(o.totalAmount)}</td>
                  <td className="px-4 py-3">{o.shippingAddress}</td>
                  <td className="px-4 py-3">{formatDate(o.createdAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
