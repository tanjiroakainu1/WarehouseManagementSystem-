import { FormEvent, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Alert, Button, Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { supplierNav } from '@/lib/constants';
import { formatDate, formatMoney } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';
import { getSupplierByUserId } from '@/store/helpers';

export default function SupplierInvoices() {
  const user = useWmsStore((s) => s.getCurrentUser());
  const state = useWmsStore();
  const purchaseOrders = useWmsStore((s) => s.purchaseOrders);
  const supplierInvoices = useWmsStore((s) => s.supplierInvoices);
  const submitInvoice = useWmsStore((s) => s.submitInvoice);
  const sup = user ? getSupplierByUserId(state, user.id) : null;
  const [poId, setPoId] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const myPOs = purchaseOrders.filter((p) => p.supplierId === sup?.id);
  const myInvoices = supplierInvoices.filter((i) => i.supplierId === sup?.id);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitInvoice(Number(poId), invoiceNumber, Number(amount));
    setMessage('Invoice submitted successfully.');
    setPoId('');
    setInvoiceNumber('');
    setAmount('');
  };

  return (
    <ProtectedRoute roles={['supplier']}>
      <AppLayout navItems={supplierNav} title="Submit Invoices">
        {message && <Alert type="success" message={message} />}
        <Card className="mb-6">
          <CardHeader title="Submit Invoice" />
          <CardBody>
            <form onSubmit={handleSubmit} className="grid max-w-lg gap-4">
              <div>
                <label className="mb-1 block text-sm font-semibold">Purchase Order</label>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={poId} onChange={(e) => setPoId(e.target.value)} required>
                  <option value="">Select PO</option>
                  {myPOs.map((po) => <option key={po.id} value={po.id}>{po.poNumber} — {formatMoney(po.totalAmount)}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Invoice Number</label>
                <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Amount</label>
                <input type="number" min={0} step="0.01" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={amount} onChange={(e) => setAmount(e.target.value)} required />
              </div>
              <Button type="submit">Submit Invoice</Button>
            </form>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Submitted Invoices" />
          <CardBody>
            <Table headers={['Invoice #', 'PO', 'Amount', 'Status', 'Submitted']}>
              {myInvoices.map((inv) => (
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
      </AppLayout>
    </ProtectedRoute>
  );
}
