import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody, Table } from '@/components/ui';
import { inventoryControllerNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsData } from '@/hooks/useWmsData';
import { useWmsStore } from '@/store/useWmsStore';

export default function InventoryControllerReports() {
  const { stats } = useWmsData();
  const stockAdjustments = useWmsStore((s) => s.stockAdjustments);
  const stockAudits = useWmsStore((s) => s.stockAudits);
  const products = useWmsStore((s) => s.products);

  return (
    <ProtectedRoute roles={['inventory_controller']}>
      <AppLayout navItems={inventoryControllerNav} title="Inventory Reports">
        <div className="wms-stat-grid-3">
          <StatCard icon="📦" value={stats.totalStock} label="Total Stock" color="blue" />
          <StatCard icon="🔧" value={stockAdjustments.length} label="Adjustments" color="orange" />
          <StatCard icon="🔍" value={stockAudits.length} label="Audits" color="purple" />
        </div>
        <Card className="mb-6">
          <CardHeader title="Recent Adjustments" />
          <CardBody>
            <Table headers={['Product', 'Change', 'Date']}>
              {[...stockAdjustments].slice(-10).reverse().map((a) => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{products.find((p) => p.id === a.productId)?.name}</td>
                  <td className="px-4 py-3">{a.oldQuantity} → {a.newQuantity}</td>
                  <td className="px-4 py-3">{formatDate(a.createdAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Audit History" />
          <CardBody>
            <Table headers={['Audit #', 'Status', 'Started', 'Completed']}>
              {stockAudits.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{a.auditNumber}</td>
                  <td className="px-4 py-3">{a.status}</td>
                  <td className="px-4 py-3">{formatDate(a.startedAt)}</td>
                  <td className="px-4 py-3">{formatDate(a.completedAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
