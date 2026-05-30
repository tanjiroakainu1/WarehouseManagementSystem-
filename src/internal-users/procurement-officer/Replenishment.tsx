import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Button, Card, CardHeader, CardBody, Table } from '@/components/ui';
import { procurementOfficerNav } from '@/lib/constants';
import { formatMoney } from '@/lib/utils';
import { useWmsData } from '@/hooks/useWmsData';
import { useWmsStore } from '@/store/useWmsStore';

export default function ProcurementReplenishment() {
  const { lowStockProducts: lowStock } = useWmsData();
  const createPR = useWmsStore((s) => s.createPR);

  return (
    <ProtectedRoute roles={['procurement_officer']}>
      <AppLayout navItems={procurementOfficerNav} title="Replenishment">
        <Card>
          <CardHeader title="Items Needing Replenishment" />
          <CardBody>
            <Table headers={['SKU', 'Product', 'On Hand', 'Reorder Level', 'Unit Price', 'Action']}>
              {lowStock.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">{p.sku}</td>
                  <td className="px-4 py-3 font-semibold">{p.name}</td>
                  <td className="px-4 py-3 text-red-600 font-bold">{p.totalQty}</td>
                  <td className="px-4 py-3">{p.reorderLevel}</td>
                  <td className="px-4 py-3">{formatMoney(p.unitPrice)}</td>
                  <td className="px-4 py-3">
                    <Button size="sm" onClick={() => createPR(p.id, p.reorderLevel * 2 - p.totalQty, 'Low stock replenishment')}>
                      Create PR
                    </Button>
                  </td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
