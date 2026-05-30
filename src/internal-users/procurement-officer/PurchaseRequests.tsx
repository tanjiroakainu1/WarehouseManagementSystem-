import { FormEvent, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Alert, Button, Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { procurementOfficerNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function ProcurementPurchaseRequests() {
  const products = useWmsStore((s) => s.products);
  const purchaseRequests = useWmsStore((s) => s.purchaseRequests);
  const createPR = useWmsStore((s) => s.createPR);
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    createPR(Number(productId), Number(quantity), reason);
    setMessage('Purchase request created.');
    setProductId('');
    setQuantity('');
    setReason('');
  };

  return (
    <ProtectedRoute roles={['procurement_officer']}>
      <AppLayout navItems={procurementOfficerNav} title="Purchase Requests">
        {message && <Alert type="success" message={message} />}
        <Card className="mb-6">
          <CardHeader title="Create Purchase Request" />
          <CardBody>
            <form onSubmit={handleSubmit} className="grid max-w-lg gap-4">
              <div>
                <label className="mb-1 block text-sm font-semibold">Product</label>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={productId} onChange={(e) => setProductId(e.target.value)} required>
                  <option value="">Select product</option>
                  {products.filter((p) => p.status === 'active').map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Quantity</label>
                <input type="number" min={1} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Reason</label>
                <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={reason} onChange={(e) => setReason(e.target.value)} required />
              </div>
              <Button type="submit">Submit PR</Button>
            </form>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="All Purchase Requests" />
          <CardBody>
            <Table headers={['PR #', 'Product', 'Qty', 'Reason', 'Status', 'Date']}>
              {[...purchaseRequests].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((pr) => (
                <tr key={pr.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{pr.requestNumber}</td>
                  <td className="px-4 py-3">{products.find((p) => p.id === pr.productId)?.name}</td>
                  <td className="px-4 py-3">{pr.quantity}</td>
                  <td className="px-4 py-3">{pr.reason}</td>
                  <td className="px-4 py-3"><Badge status={pr.status} /></td>
                  <td className="px-4 py-3">{formatDate(pr.createdAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
