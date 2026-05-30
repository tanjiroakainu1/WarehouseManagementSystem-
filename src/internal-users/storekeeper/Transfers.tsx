import { FormEvent, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Alert, Button, Card, CardHeader, CardBody } from '@/components/ui';
import { storekeeperNav } from '@/lib/constants';
import { useWmsStore } from '@/store/useWmsStore';

export default function StorekeeperTransfers() {
  const products = useWmsStore((s) => s.products);
  const locations = useWmsStore((s) => s.locations);
  const createMovement = useWmsStore((s) => s.createMovement);
  const [productId, setProductId] = useState('');
  const [fromLocationId, setFromLocationId] = useState('');
  const [toLocationId, setToLocationId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [notes, setNotes] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    createMovement({
      productId: Number(productId),
      fromLocationId: Number(fromLocationId),
      toLocationId: Number(toLocationId),
      quantity: Number(quantity),
      movementType: 'transfer',
      notes,
    });
    setMessage('Transfer request submitted for manager approval.');
    setProductId('');
    setFromLocationId('');
    setToLocationId('');
    setQuantity('');
    setNotes('');
  };

  return (
    <ProtectedRoute roles={['storekeeper']}>
      <AppLayout navItems={storekeeperNav} title="Transfer Stock">
        {message && <Alert type="success" message={message} />}
        <Card>
          <CardHeader title="Request Stock Transfer" />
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
                <label className="mb-1 block text-sm font-semibold">From Location</label>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={fromLocationId} onChange={(e) => setFromLocationId(e.target.value)} required>
                  <option value="">Select location</option>
                  {locations.map((l) => <option key={l.id} value={l.id}>{l.binCode}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">To Location</label>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={toLocationId} onChange={(e) => setToLocationId(e.target.value)} required>
                  <option value="">Select location</option>
                  {locations.map((l) => <option key={l.id} value={l.id}>{l.binCode}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Quantity</label>
                <input type="number" min={1} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Notes</label>
                <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>
              <Button type="submit">Submit Transfer</Button>
            </form>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
