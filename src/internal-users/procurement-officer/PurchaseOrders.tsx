import { FormEvent, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Alert, Button, Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { procurementOfficerNav } from '@/lib/constants';
import { formatDate, formatMoney } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function ProcurementPurchaseOrders() {
  const suppliers = useWmsStore((s) => s.suppliers);
  const products = useWmsStore((s) => s.products);
  const purchaseOrders = useWmsStore((s) => s.purchaseOrders);
  const supplierInvoices = useWmsStore((s) => s.supplierInvoices);
  const createPO = useWmsStore((s) => s.createPO);
  const [supplierId, setSupplierId] = useState('');
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');
  const [expectedDelivery, setExpectedDelivery] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    createPO({
      supplierId: Number(supplierId),
      productId: Number(productId),
      quantity: Number(quantity),
      unitPrice: Number(unitPrice),
      expectedDelivery,
    });
    setMessage('Purchase order created and sent to supplier.');
    setSupplierId('');
    setProductId('');
    setQuantity('');
    setUnitPrice('');
    setExpectedDelivery('');
  };

  return (
    <ProtectedRoute roles={['procurement_officer']}>
      <AppLayout navItems={procurementOfficerNav} title="Purchase Orders">
        {message && <Alert type="success" message={message} />}
        <Card className="mb-6">
          <CardHeader title="Create Purchase Order" />
          <CardBody>
            <form onSubmit={handleSubmit} className="grid max-w-lg gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-semibold">Supplier</label>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={supplierId} onChange={(e) => setSupplierId(e.target.value)} required>
                  <option value="">Select supplier</option>
                  {suppliers.map((s) => <option key={s.id} value={s.id}>{s.companyName}</option>)}
                </select>
              </div>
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
                <label className="mb-1 block text-sm font-semibold">Unit Price</label>
                <input type="number" min={0} step="0.01" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={unitPrice} onChange={(e) => setUnitPrice(e.target.value)} required />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-semibold">Expected Delivery</label>
                <input type="date" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={expectedDelivery} onChange={(e) => setExpectedDelivery(e.target.value)} required />
              </div>
              <div className="sm:col-span-2"><Button type="submit">Create PO</Button></div>
            </form>
          </CardBody>
        </Card>
        <Card className="mb-6">
          <CardHeader title="Purchase Orders" />
          <CardBody>
            <Table headers={['PO #', 'Supplier', 'Total', 'Status', 'Expected', 'Created']}>
              {purchaseOrders.map((po) => (
                <tr key={po.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{po.poNumber}</td>
                  <td className="px-4 py-3">{suppliers.find((s) => s.id === po.supplierId)?.companyName}</td>
                  <td className="px-4 py-3">{formatMoney(po.totalAmount)}</td>
                  <td className="px-4 py-3"><Badge status={po.status} /></td>
                  <td className="px-4 py-3">{po.expectedDelivery ?? '—'}</td>
                  <td className="px-4 py-3">{formatDate(po.createdAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
        {supplierInvoices.length > 0 && (
          <Card>
            <CardHeader title="Supplier Invoices" />
            <CardBody>
              <Table headers={['Invoice #', 'PO', 'Amount', 'Status', 'Submitted']}>
                {supplierInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{inv.invoiceNumber}</td>
                    <td className="px-4 py-3">{purchaseOrders.find((p) => p.id === inv.poId)?.poNumber}</td>
                    <td className="px-4 py-3">{formatMoney(inv.amount)}</td>
                    <td className="px-4 py-3"><Badge status={inv.status} /></td>
                    <td className="px-4 py-3">{formatDate(inv.submittedAt)}</td>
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
