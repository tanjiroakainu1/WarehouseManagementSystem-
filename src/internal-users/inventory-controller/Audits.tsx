import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Button, Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { inventoryControllerNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function InventoryControllerAudits() {
  const products = useWmsStore((s) => s.products);
  const stockAudits = useWmsStore((s) => s.stockAudits);
  const stockAuditItems = useWmsStore((s) => s.stockAuditItems);
  const getStock = useWmsStore((s) => s.getStock);
  const startAudit = useWmsStore((s) => s.startAudit);
  const completeAudit = useWmsStore((s) => s.completeAudit);
  const [modalOpen, setModalOpen] = useState(false);
  const [counts, setCounts] = useState<Record<number, string>>({});

  const active = products.filter((p) => p.status === 'active');
  const inProgress = stockAudits.filter((a) => a.status === 'in_progress');

  const openModal = () => {
    const initial: Record<number, string> = {};
    active.forEach((p) => { initial[p.id] = String(getStock(p.id)); });
    setCounts(initial);
    setModalOpen(true);
  };

  const handleStart = () => {
    const parsed: Record<number, number> = {};
    active.forEach((p) => { parsed[p.id] = Number(counts[p.id] ?? getStock(p.id)); });
    startAudit(parsed);
    setModalOpen(false);
  };

  return (
    <ProtectedRoute roles={['inventory_controller']}>
      <AppLayout navItems={inventoryControllerNav} title="Stock Audits">
        <Card className="mb-6">
          <CardHeader title="Stock Audits" action={<Button onClick={openModal}>Start New Audit</Button>} />
          <CardBody>
            {stockAudits.length === 0 ? <EmptyState message="No audits conducted yet." /> : (
              <Table headers={['Audit #', 'Status', 'Started', 'Completed', 'Actions']}>
                {[...stockAudits].sort((a, b) => b.startedAt.localeCompare(a.startedAt)).map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{a.auditNumber}</td>
                    <td className="px-4 py-3"><Badge status={a.status} /></td>
                    <td className="px-4 py-3">{formatDate(a.startedAt)}</td>
                    <td className="px-4 py-3">{formatDate(a.completedAt)}</td>
                    <td className="px-4 py-3">
                      {a.status === 'in_progress' && (
                        <Button size="sm" variant="success" onClick={() => completeAudit(a.id)}>Complete Audit</Button>
                      )}
                    </td>
                  </tr>
                ))}
              </Table>
            )}
          </CardBody>
        </Card>
        {inProgress.length > 0 && (
          <Card>
            <CardHeader title="Audit Variances (In Progress)" />
            <CardBody>
              <Table headers={['Product', 'System Qty', 'Counted', 'Variance']}>
                {stockAuditItems.filter((i) => inProgress.some((a) => a.id === i.auditId)).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{products.find((p) => p.id === item.productId)?.name ?? '—'}</td>
                    <td className="px-4 py-3">{item.systemQty}</td>
                    <td className="px-4 py-3">{item.countedQty}</td>
                    <td className={`px-4 py-3 font-semibold ${item.variance !== 0 ? 'text-red-600' : 'text-emerald-600'}`}>{item.variance}</td>
                  </tr>
                ))}
              </Table>
            </CardBody>
          </Card>
        )}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
              <h3 className="mb-4 text-lg font-bold">Enter Physical Counts</h3>
              <div className="space-y-3">
                {active.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium">{p.name} (system: {getStock(p.id)})</span>
                    <input type="number" min={0} className="w-24 rounded-lg border border-slate-200 px-2 py-1 text-sm" value={counts[p.id] ?? ''} onChange={(e) => setCounts({ ...counts, [p.id]: e.target.value })} />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex gap-2">
                <Button onClick={handleStart}>Start Audit</Button>
                <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
              </div>
            </div>
          </div>
        )}
      </AppLayout>
    </ProtectedRoute>
  );
}
