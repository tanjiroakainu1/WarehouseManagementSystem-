import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { auditorNav } from '@/lib/constants';
import { formatMoney } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function AuditorInventoryRecords() {
  const products = useWmsStore((s) => s.products);
  const getStock = useWmsStore((s) => s.getStock);
  const inventory = useWmsStore((s) => s.inventory);
  const locations = useWmsStore((s) => s.locations);

  return (
    <ProtectedRoute roles={['auditor']}>
      <AppLayout navItems={auditorNav} title="Inventory Records">
        <Card className="mb-6">
          <CardHeader title="Product Inventory" />
          <CardBody>
            <Table headers={['SKU', 'Product', 'On Hand', 'Reorder', 'Unit Price']}>
              {products.filter((p) => p.status === 'active').map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">{p.sku}</td>
                  <td className="px-4 py-3">{p.name}</td>
                  <td className="px-4 py-3">{getStock(p.id)}</td>
                  <td className="px-4 py-3">{p.reorderLevel}</td>
                  <td className="px-4 py-3">{formatMoney(p.unitPrice)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Location Detail" />
          <CardBody>
            <Table headers={['Product', 'Location', 'Quantity']}>
              {inventory.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{products.find((p) => p.id === row.productId)?.name}</td>
                  <td className="px-4 py-3">{row.locationId ? locations.find((l) => l.id === row.locationId)?.binCode : 'Unassigned'}</td>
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
