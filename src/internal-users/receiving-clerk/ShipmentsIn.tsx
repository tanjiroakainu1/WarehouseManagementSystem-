import { FormEvent, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Alert, Button, Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { receivingClerkNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

interface LineItem { productId: string; expectedQty: string; receivedQty: string; damagedQty: string }

export default function ReceivingClerkShipmentsIn() {
  const suppliers = useWmsStore((s) => s.suppliers);
  const products = useWmsStore((s) => s.products);
  const purchaseOrders = useWmsStore((s) => s.purchaseOrders);
  const receivingRecords = useWmsStore((s) => s.receivingRecords);
  const createReceiving = useWmsStore((s) => s.createReceiving);
  const [supplierId, setSupplierId] = useState('');
  const [poId, setPoId] = useState('');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<LineItem[]>([{ productId: '', expectedQty: '', receivedQty: '', damagedQty: '0' }]);
  const [message, setMessage] = useState<string | null>(null);

  const addLine = () => setItems([...items, { productId: '', expectedQty: '', receivedQty: '', damagedQty: '0' }]);
  const updateLine = (i: number, field: keyof LineItem, val: string) => {
    const next = [...items];
    next[i] = { ...next[i], [field]: val };
    setItems(next);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = items.filter((it) => it.productId).map((it) => ({
      productId: Number(it.productId),
      expectedQty: Number(it.expectedQty) || 0,
      receivedQty: Number(it.receivedQty) || 0,
      damagedQty: Number(it.damagedQty) || 0,
    }));
    if (!supplierId || parsed.length === 0) return;
    createReceiving({
      supplierId: Number(supplierId),
      poId: poId ? Number(poId) : undefined,
      notes,
      items: parsed,
    });
    setMessage('Receiving record created.');
    setItems([{ productId: '', expectedQty: '', receivedQty: '', damagedQty: '0' }]);
    setNotes('');
  };

  return (
    <ProtectedRoute roles={['receiving_clerk']}>
      <AppLayout navItems={receivingClerkNav} title="Incoming Shipments">
        {message && <Alert type="success" message={message} />}
        <Card className="mb-6">
          <CardHeader title="Record Incoming Shipment" />
          <CardBody>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold">Supplier</label>
                  <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={supplierId} onChange={(e) => setSupplierId(e.target.value)} required>
                    <option value="">Select supplier</option>
                    {suppliers.map((s) => <option key={s.id} value={s.id}>{s.companyName}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">PO (optional)</label>
                  <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={poId} onChange={(e) => setPoId(e.target.value)}>
                    <option value="">None</option>
                    {purchaseOrders.filter((p) => ['sent', 'confirmed'].includes(p.status)).map((p) => (
                      <option key={p.id} value={p.id}>{p.poNumber}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Notes</label>
                <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between"><span className="text-sm font-bold">Line Items</span><Button type="button" size="sm" variant="outline" onClick={addLine}>+ Add Line</Button></div>
                {items.map((line, i) => (
                  <div key={i} className="grid gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 sm:grid-cols-4">
                    <select className="rounded-lg border border-slate-200 px-2 py-1.5 text-sm" value={line.productId} onChange={(e) => updateLine(i, 'productId', e.target.value)} required>
                      <option value="">Product</option>
                      {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                    <input type="number" placeholder="Expected" className="rounded-lg border border-slate-200 px-2 py-1.5 text-sm" value={line.expectedQty} onChange={(e) => updateLine(i, 'expectedQty', e.target.value)} />
                    <input type="number" placeholder="Received" className="rounded-lg border border-slate-200 px-2 py-1.5 text-sm" value={line.receivedQty} onChange={(e) => updateLine(i, 'receivedQty', e.target.value)} />
                    <input type="number" placeholder="Damaged" className="rounded-lg border border-slate-200 px-2 py-1.5 text-sm" value={line.damagedQty} onChange={(e) => updateLine(i, 'damagedQty', e.target.value)} />
                  </div>
                ))}
              </div>
              <Button type="submit">Create Receiving Record</Button>
            </form>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Recent Receipts" />
          <CardBody>
            <Table headers={['Receipt #', 'Status', 'Notes', 'Received At']}>
              {[...receivingRecords].sort((a, b) => b.receivedAt.localeCompare(a.receivedAt)).map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{r.receiptNumber}</td>
                  <td className="px-4 py-3"><Badge status={r.status} /></td>
                  <td className="px-4 py-3">{r.notes || '—'}</td>
                  <td className="px-4 py-3">{formatDate(r.receivedAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
