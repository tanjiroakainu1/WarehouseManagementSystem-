import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Button, Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { supplierNav } from '@/lib/constants';
import { formatDate, formatMoney } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';
import { getSupplierByUserId } from '@/store/helpers';

export default function SupplierPurchaseOrders() {
  const user = useWmsStore((s) => s.getCurrentUser());
  const state = useWmsStore();
  const purchaseOrders = useWmsStore((s) => s.purchaseOrders);
  const confirmPO = useWmsStore((s) => s.confirmPO);
  const sup = user ? getSupplierByUserId(state, user.id) : null;
  const myPOs = purchaseOrders.filter((p) => p.supplierId === sup?.id);

  return (
    <ProtectedRoute roles={['supplier']}>
      <AppLayout navItems={supplierNav} title="Purchase Orders">
        <Card>
          <CardHeader title="My Purchase Orders" />
          <CardBody>
            {myPOs.length === 0 ? <EmptyState message="No purchase orders assigned to you." /> : (
              <Table headers={['PO #', 'Total', 'Status', 'Expected Delivery', 'Created', 'Action']}>
                {myPOs.map((po) => (
                  <tr key={po.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold">{po.poNumber}</td>
                    <td className="px-4 py-3">{formatMoney(po.totalAmount)}</td>
                    <td className="px-4 py-3"><Badge status={po.status} /></td>
                    <td className="px-4 py-3">{po.expectedDelivery ?? '—'}</td>
                    <td className="px-4 py-3">{formatDate(po.createdAt)}</td>
                    <td className="px-4 py-3">
                      {po.status === 'sent' && (
                        <Button size="sm" variant="success" onClick={() => confirmPO(po.id)}>Confirm PO</Button>
                      )}
                    </td>
                  </tr>
                ))}
              </Table>
            )}
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
