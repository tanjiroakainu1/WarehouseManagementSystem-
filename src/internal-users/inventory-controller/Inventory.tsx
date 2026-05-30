import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { inventoryControllerNav } from '@/lib/constants';
import { formatMoney } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function InventoryControllerInventory() {
  const products = useWmsStore((s) => s.products);
  const getStock = useWmsStore((s) => s.getStock);
  const locations = useWmsStore((s) => s.locations);
  const inventory = useWmsStore((s) => s.inventory);

  const active = products.filter((p) => p.status === 'active');
  const locLabel = (id: number | null) => (id ? locations.find((l) => l.id === id)?.binCode ?? '—' : 'Unassigned');

  return (
    <ProtectedRoute roles={['inventory_controller']}>
      <AppLayout navItems={inventoryControllerNav} title="Track Stock">
        <Card className="mb-6">
          <CardHeader title="Product Stock Summary" />
          <CardBody>
            <Table headers={['SKU', 'Product', 'On Hand', 'Reorder', 'Price', 'Status']}>
              {active.map((p) => {
                const qty = getStock(p.id);
                return (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs">{p.sku}</td>
                    <td className="px-4 py-3 font-semibold">{p.name}</td>
                    <td className="px-4 py-3">{qty}</td>
                    <td className="px-4 py-3">{p.reorderLevel}</td>
                    <td className="px-4 py-3">{formatMoney(p.unitPrice)}</td>
                    <td className="px-4 py-3"><Badge status={qty <= p.reorderLevel ? 'pending' : 'active'} /></td>
                  </tr>
                );
              })}
            </Table>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Location Breakdown" />
          <CardBody>
            <Table headers={['Product', 'Location', 'Quantity']}>
              {inventory.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{products.find((p) => p.id === row.productId)?.name ?? '—'}</td>
                  <td className="px-4 py-3">{locLabel(row.locationId)}</td>
                  <td className="px-4 py-3">{row.quantity}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
