import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { warehouseManagerNav } from '@/lib/constants';
import { formatMoney } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function WarehouseManagerInventoryOverview() {
  const products = useWmsStore((s) => s.products);
  const getStock = useWmsStore((s) => s.getStock);

  const active = products.filter((p) => p.status === 'active');

  return (
    <ProtectedRoute roles={['warehouse_manager']}>
      <AppLayout navItems={warehouseManagerNav} title="Inventory Overview">
        <Card>
          <CardHeader title="Stock Levels" />
          <CardBody>
            <Table headers={['SKU', 'Product', 'Category', 'On Hand', 'Reorder Level', 'Unit Price', 'Status']}>
              {active.map((p) => {
                const qty = getStock(p.id);
                const low = qty <= p.reorderLevel;
                return (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs">{p.sku}</td>
                    <td className="px-4 py-3 font-semibold">{p.name}</td>
                    <td className="px-4 py-3">{p.category}</td>
                    <td className="px-4 py-3">{qty}{low && ' ⚠️'}</td>
                    <td className="px-4 py-3">{p.reorderLevel}</td>
                    <td className="px-4 py-3">{formatMoney(p.unitPrice)}</td>
                    <td className="px-4 py-3"><Badge status={low ? 'pending' : 'active'} /></td>
                  </tr>
                );
              })}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
