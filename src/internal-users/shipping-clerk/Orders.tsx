import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { shippingClerkNav } from '@/lib/constants';
import { formatDate, formatMoney } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';

export default function ShippingClerkOrders() {
  const orders = useWmsStore((s) => s.orders);
  const outgoing = orders.filter((o) => ['packing', 'ready', 'shipped'].includes(o.status));

  return (
    <ProtectedRoute roles={['shipping_clerk']}>
      <AppLayout navItems={shippingClerkNav} title="Outgoing Orders">
        <Card>
          <CardHeader title="Outgoing Orders" />
          <CardBody>
            <Table headers={['Order #', 'Status', 'Total', 'Address', 'Created']}>
              {[...outgoing].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((o) => (
                <tr key={o.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold">{o.orderNumber}</td>
                  <td className="px-4 py-3"><Badge status={o.status} /></td>
                  <td className="px-4 py-3">{formatMoney(o.totalAmount)}</td>
                  <td className="px-4 py-3">{o.shippingAddress}</td>
                  <td className="px-4 py-3">{formatDate(o.createdAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
