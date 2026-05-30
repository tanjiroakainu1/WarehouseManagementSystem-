import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { inventoryControllerNav } from '@/lib/constants';
import { formatMoney } from '@/lib/utils';
import { useWmsData } from '@/hooks/useWmsData';

export default function InventoryControllerLowStock() {
  const { lowStockProducts: lowStock } = useWmsData();

  return (
    <ProtectedRoute roles={['inventory_controller']}>
      <AppLayout navItems={inventoryControllerNav} title="Low Stock Alerts">
        <Card>
          <CardHeader title="Products Below Reorder Level" />
          <CardBody>
            {lowStock.length === 0 ? (
              <EmptyState icon="✅" message="All products are above reorder levels." />
            ) : (
              <Table headers={['SKU', 'Product', 'On Hand', 'Reorder Level', 'Unit Price', 'Alert']}>
                {lowStock.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs">{p.sku}</td>
                    <td className="px-4 py-3 font-semibold">{p.name}</td>
                    <td className="px-4 py-3 text-red-600 font-bold">{p.totalQty}</td>
                    <td className="px-4 py-3">{p.reorderLevel}</td>
                    <td className="px-4 py-3">{formatMoney(p.unitPrice)}</td>
                    <td className="px-4 py-3"><Badge status="pending" /></td>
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
