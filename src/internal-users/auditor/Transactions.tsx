import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { auditorNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function AuditorTransactions() {
  const stockAdjustments = useWmsStore((s) => s.stockAdjustments);
  const stockMovements = useWmsStore((s) => s.stockMovements);
  const products = useWmsStore((s) => s.products);
  const users = useWmsStore((s) => s.users);

  return (
    <ProtectedRoute roles={['auditor']}>
      <AppLayout navItems={auditorNav} title="Transactions">
        <Card className="mb-6">
          <CardHeader title="Stock Adjustments" />
          <CardBody>
            <Table headers={['Product', 'Old → New', 'Reason', 'By', 'Status', 'Date']}>
              {[...stockAdjustments].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((a) => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{products.find((p) => p.id === a.productId)?.name}</td>
                  <td className="px-4 py-3">{a.oldQuantity} → {a.newQuantity}</td>
                  <td className="px-4 py-3">{a.reason}</td>
                  <td className="px-4 py-3">{users.find((u) => u.id === a.adjustedBy)?.fullName}</td>
                  <td className="px-4 py-3"><Badge status={a.auditStatus} /></td>
                  <td className="px-4 py-3">{formatDate(a.createdAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Stock Movements" />
          <CardBody>
            <Table headers={['Movement #', 'Product', 'Type', 'Qty', 'Status', 'Date']}>
              {stockMovements.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{m.movementNumber}</td>
                  <td className="px-4 py-3">{products.find((p) => p.id === m.productId)?.name}</td>
                  <td className="px-4 py-3">{m.movementType}</td>
                  <td className="px-4 py-3">{m.quantity}</td>
                  <td className="px-4 py-3"><Badge status={m.status} /></td>
                  <td className="px-4 py-3">{formatDate(m.createdAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
