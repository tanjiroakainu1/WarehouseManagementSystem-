import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { supplierNav } from '@/lib/constants';
import { useWmsStore } from '@/store/useWmsStore';
import { getSupplierByUserId } from '@/store/helpers';

export default function SupplierSchedule() {
  const user = useWmsStore((s) => s.getCurrentUser());
  const state = useWmsStore();
  const purchaseOrders = useWmsStore((s) => s.purchaseOrders);
  const sup = user ? getSupplierByUserId(state, user.id) : null;
  const scheduled = purchaseOrders.filter((p) => p.supplierId === sup?.id && ['sent', 'confirmed'].includes(p.status));

  return (
    <ProtectedRoute roles={['supplier']}>
      <AppLayout navItems={supplierNav} title="Delivery Schedule">
        <Card>
          <CardHeader title="Upcoming Deliveries" />
          <CardBody>
            {scheduled.length === 0 ? <EmptyState message="No scheduled deliveries." /> : (
              <Table headers={['PO #', 'Expected Delivery', 'Status']}>
                {scheduled.map((po) => (
                  <tr key={po.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold">{po.poNumber}</td>
                    <td className="px-4 py-3">{po.expectedDelivery ?? 'TBD'}</td>
                    <td className="px-4 py-3"><Badge status={po.status} /></td>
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
