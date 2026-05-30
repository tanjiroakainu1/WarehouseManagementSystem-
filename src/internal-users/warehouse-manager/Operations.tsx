import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { warehouseManagerNav } from '@/lib/constants';
import { formatDate, formatMoney } from '@/lib/utils';
import { useWmsData } from '@/hooks/useWmsData';

export default function WarehouseManagerOperations() {
  const { ordersWithCustomer, receivingWithMeta } = useWmsData();
  const recentOrders = [...ordersWithCustomer].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 20);
  const recentReceipts = [...receivingWithMeta].sort((a, b) => b.receivedAt.localeCompare(a.receivedAt)).slice(0, 10);

  return (
    <ProtectedRoute roles={['warehouse_manager']}>
      <AppLayout navItems={warehouseManagerNav} title="Operations">
        <Card className="mb-6">
          <CardHeader title="Recent Customer Orders" />
          <CardBody>
            {recentOrders.length === 0 ? <EmptyState message="No orders yet." /> : (
              <Table headers={['Order #', 'Customer', 'Status', 'Total', 'Date']}>
                {recentOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold">{o.orderNumber}</td>
                    <td className="px-4 py-3">{o.customerName}</td>
                    <td className="px-4 py-3"><Badge status={o.status} /></td>
                    <td className="px-4 py-3">{formatMoney(o.totalAmount)}</td>
                    <td className="px-4 py-3">{formatDate(o.createdAt)}</td>
                  </tr>
                ))}
              </Table>
            )}
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Incoming Shipments" />
          <CardBody>
            {recentReceipts.length === 0 ? <EmptyState message="No receiving records." /> : (
              <Table headers={['Receipt #', 'Receiver', 'Supplier', 'Status', 'Received At']}>
                {recentReceipts.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{r.receiptNumber}</td>
                    <td className="px-4 py-3">{r.receiverName}</td>
                    <td className="px-4 py-3">{r.supplierLabel}</td>
                    <td className="px-4 py-3"><Badge status={r.status} /></td>
                    <td className="px-4 py-3">{formatDate(r.receivedAt)}</td>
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
