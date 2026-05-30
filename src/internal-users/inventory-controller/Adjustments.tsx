import { FormEvent, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Alert, Button, Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { inventoryControllerNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function InventoryControllerAdjustments() {
  const products = useWmsStore((s) => s.products);
  const stockAdjustments = useWmsStore((s) => s.stockAdjustments);
  const getStock = useWmsStore((s) => s.getStock);
  const adjustStock = useWmsStore((s) => s.adjustStock);
  const users = useWmsStore((s) => s.users);
  const [productId, setProductId] = useState('');
  const [newQuantity, setNewQuantity] = useState('');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const pid = Number(productId);
    const qty = Number(newQuantity);
    if (!pid || qty < 0 || !reason) return;
    adjustStock(pid, qty, reason);
    setProductId('');
    setNewQuantity('');
    setReason('');
    setMessage('Stock adjustment recorded.');
  };

  const productName = (id: number) => products.find((p) => p.id === id)?.name ?? '—';
  const userName = (id: number) => users.find((u) => u.id === id)?.fullName ?? '—';

  return (
    <ProtectedRoute roles={['inventory_controller']}>
      <AppLayout navItems={inventoryControllerNav} title="Stock Adjustments">
        {message && <Alert type="success" message={message} />}
        <Card className="mb-6">
          <CardHeader title="Adjust Stock" />
          <CardBody>
            <form onSubmit={handleSubmit} className="grid max-w-lg gap-4">
              <div>
                <label className="mb-1 block text-sm font-semibold">Product</label>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={productId} onChange={(e) => setProductId(e.target.value)} required>
                  <option value="">Select product</option>
                  {products.filter((p) => p.status === 'active').map((p) => (
                    <option key={p.id} value={p.id}>{p.name} (current: {getStock(p.id)})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">New Quantity</label>
                <input type="number" min={0} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={newQuantity} onChange={(e) => setNewQuantity(e.target.value)} required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Reason</label>
                <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={reason} onChange={(e) => setReason(e.target.value)} required />
              </div>
              <Button type="submit">Submit Adjustment</Button>
            </form>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Adjustment History" />
          <CardBody>
            <Table headers={['Product', 'Old Qty', 'New Qty', 'Reason', 'By', 'Status', 'Date']}>
              {[...stockAdjustments].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((a) => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{productName(a.productId)}</td>
                  <td className="px-4 py-3">{a.oldQuantity}</td>
                  <td className="px-4 py-3">{a.newQuantity}</td>
                  <td className="px-4 py-3">{a.reason}</td>
                  <td className="px-4 py-3">{userName(a.adjustedBy)}</td>
                  <td className="px-4 py-3"><Badge status={a.auditStatus} /></td>
                  <td className="px-4 py-3">{formatDate(a.createdAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
