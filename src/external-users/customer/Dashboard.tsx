import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody } from '@/components/ui';
import { customerNav } from '@/lib/constants';
import { useWmsStore } from '@/store/useWmsStore';

export default function CustomerDashboard() {
  const user = useWmsStore((s) => s.getCurrentUser());
  const orders = useWmsStore((s) => s.orders);
  const shipments = useWmsStore((s) => s.shipments);
  const myOrders = orders.filter((o) => o.customerId === user?.id);
  const myShipments = shipments.filter((s) => myOrders.some((o) => o.id === s.orderId));

  return (
    <ProtectedRoute roles={['customer']}>
      <AppLayout navItems={customerNav} title="Customer Dashboard">
        <div className="wms-stat-grid-2">
          <StatCard icon="🛍️" value={myOrders.length} label="My Orders" color="blue" />
          <StatCard icon="📦" value={myShipments.length} label="Shipments" color="cyan" />
        </div>
        <Card><CardHeader title="Welcome" /><CardBody><p className="text-sm text-slate-600">Place orders, view shipments, and track deliveries.</p></CardBody></Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
