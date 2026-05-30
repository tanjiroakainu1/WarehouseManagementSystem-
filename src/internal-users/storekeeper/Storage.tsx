import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { storekeeperNav } from '@/lib/constants';
import { useWmsStore } from '@/store/useWmsStore';

export default function StorekeeperStorage() {
  const locations = useWmsStore((s) => s.locations);
  const inventory = useWmsStore((s) => s.inventory);
  const products = useWmsStore((s) => s.products);

  return (
    <ProtectedRoute roles={['storekeeper']}>
      <AppLayout navItems={storekeeperNav} title="Store Products">
        <Card className="mb-6">
          <CardHeader title="Warehouse Locations" />
          <CardBody>
            <Table headers={['Bin Code', 'Zone', 'Aisle', 'Shelf', 'Capacity', 'Status']}>
              {locations.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono font-semibold">{l.binCode}</td>
                  <td className="px-4 py-3">{l.zone}</td>
                  <td className="px-4 py-3">{l.aisle}</td>
                  <td className="px-4 py-3">{l.shelf}</td>
                  <td className="px-4 py-3">{l.capacity}</td>
                  <td className="px-4 py-3"><Badge status={l.status} /></td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Stored Inventory" />
          <CardBody>
            <Table headers={['Product', 'Location', 'Quantity']}>
              {inventory.filter((i) => i.locationId).map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{products.find((p) => p.id === row.productId)?.name}</td>
                  <td className="px-4 py-3">{locations.find((l) => l.id === row.locationId)?.binCode}</td>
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
