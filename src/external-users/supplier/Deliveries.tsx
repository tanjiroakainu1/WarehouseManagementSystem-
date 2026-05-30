import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Button, Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { supplierNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';
import { getSupplierByUserId } from '@/store/helpers';

export default function SupplierDeliveries() {
  const user = useWmsStore((s) => s.getCurrentUser());
  const state = useWmsStore();
  const purchaseOrders = useWmsStore((s) => s.purchaseOrders);
  const confirmPO = useWmsStore((s) => s.confirmPO);
  const sup = user ? getSupplierByUserId(state, user.id) : null;
  const toConfirm = purchaseOrders.filter((p) => p.supplierId === sup?.id && p.status === 'sent');

  return (
    <ProtectedRoute roles={['supplier']}>
      <AppLayout navItems={supplierNav} title="Confirm Deliveries">
        <Card>
          <CardHeader title="Pending Delivery Confirmations" />
          <CardBody>
            {toConfirm.length === 0 ? <EmptyState message="No deliveries pending confirmation." /> : (
              <Table headers={['PO #', 'Expected Delivery', 'Status', 'Action']}>
                {toConfirm.map((po) => (
                  <tr key={po.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{po.poNumber}</td>
                    <td className="px-4 py-3">{po.expectedDelivery ?? '—'}</td>
                    <td className="px-4 py-3"><Badge status={po.status} /></td>
                    <td className="px-4 py-3">
                      <Button size="sm" variant="success" onClick={() => confirmPO(po.id)}>Confirm Delivery</Button>
                    </td>
                  </tr>
                ))}
              </Table>
            )}
          </CardBody>
        </Card>
        <Card className="mt-6">
          <CardHeader title="Confirmed Orders" />
          <CardBody>
            <Table headers={['PO #', 'Confirmed At', 'Status']}>
              {purchaseOrders.filter((p) => p.supplierId === sup?.id && p.confirmedAt).map((po) => (
                <tr key={po.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{po.poNumber}</td>
                  <td className="px-4 py-3">{formatDate(po.confirmedAt)}</td>
                  <td className="px-4 py-3"><Badge status={po.status} /></td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
