import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody, Table } from '@/components/ui';
import { warehouseManagerNav } from '@/lib/constants';
import { formatDate, formatMoney } from '@/lib/utils';
import { useWmsData } from '@/hooks/useWmsData';
import { useWmsStore } from '@/store/useWmsStore';

export default function WarehouseManagerReports() {
  const { stats } = useWmsData();
  const orders = useWmsStore((s) => s.orders);
  const purchaseOrders = useWmsStore((s) => s.purchaseOrders);

  return (
    <ProtectedRoute roles={['warehouse_manager']}>
      <AppLayout navItems={warehouseManagerNav} title="Reports">
        <div className="wms-stat-grid-4">
          <StatCard icon="🛒" value={orders.length} label="Total Orders" color="blue" />
          <StatCard icon="📥" value={stats.pendingReceipts} label="Pending Receipts" color="orange" />
          <StatCard icon="🛍️" value={stats.pendingPos} label="Open POs" color="cyan" />
          <StatCard icon="⚠️" value={stats.lowStock} label="Low Stock" color="red" />
        </div>
        <Card className="mb-6">
          <CardHeader title="Order Summary" />
          <CardBody>
            <Table headers={['Order #', 'Status', 'Total', 'Created']}>
              {[...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((o) => (
                <tr key={o.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{o.orderNumber}</td>
                  <td className="px-4 py-3">{o.status}</td>
                  <td className="px-4 py-3">{formatMoney(o.totalAmount)}</td>
                  <td className="px-4 py-3">{formatDate(o.createdAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Purchase Orders" />
          <CardBody>
            <Table headers={['PO #', 'Status', 'Total', 'Expected Delivery']}>
              {purchaseOrders.map((po) => (
                <tr key={po.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{po.poNumber}</td>
                  <td className="px-4 py-3">{po.status}</td>
                  <td className="px-4 py-3">{formatMoney(po.totalAmount)}</td>
                  <td className="px-4 py-3">{po.expectedDelivery ?? '—'}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
