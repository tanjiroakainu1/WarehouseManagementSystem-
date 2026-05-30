import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Button, Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { receivingClerkNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function ReceivingClerkVerify() {
  const receivingRecords = useWmsStore((s) => s.receivingRecords);
  const receivingItems = useWmsStore((s) => s.receivingItems);
  const products = useWmsStore((s) => s.products);
  const verifyReceiving = useWmsStore((s) => s.verifyReceiving);

  const pending = receivingRecords.filter((r) => r.status === 'pending');
  const productName = (id: number) => products.find((p) => p.id === id)?.name ?? '—';

  return (
    <ProtectedRoute roles={['receiving_clerk']}>
      <AppLayout navItems={receivingClerkNav} title="Verify Items">
        {pending.length === 0 ? (
          <Card><CardBody><EmptyState message="No receipts pending verification." /></CardBody></Card>
        ) : pending.map((r) => (
          <Card key={r.id} className="mb-4">
            <CardHeader title={r.receiptNumber} action={<Button size="sm" variant="success" onClick={() => verifyReceiving(r.id)}>Verify Receiving</Button>} />
            <CardBody>
              <p className="mb-3 text-sm text-slate-600">Received: {formatDate(r.receivedAt)} · <Badge status={r.status} /></p>
              <Table headers={['Product', 'Expected', 'Received', 'Damaged']}>
                {receivingItems.filter((i) => i.receivingId === r.id).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{productName(item.productId)}</td>
                    <td className="px-4 py-3">{item.expectedQty}</td>
                    <td className="px-4 py-3">{item.receivedQty}</td>
                    <td className="px-4 py-3">{item.damagedQty}</td>
                  </tr>
                ))}
              </Table>
            </CardBody>
          </Card>
        ))}
      </AppLayout>
    </ProtectedRoute>
  );
}
