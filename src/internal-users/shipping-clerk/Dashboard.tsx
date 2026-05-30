import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody } from '@/components/ui';
import { shippingClerkNav } from '@/lib/constants';
import { useWmsStore } from '@/store/useWmsStore';

export default function ShippingClerkDashboard() {
  const orders = useWmsStore((s) => s.orders);
  const shipments = useWmsStore((s) => s.shipments);
  const ready = orders.filter((o) => o.status === 'ready').length;
  const inTransit = shipments.filter((s) => s.status === 'in_transit' || s.status === 'dispatched').length;

  return (
    <ProtectedRoute roles={['shipping_clerk']}>
      <AppLayout navItems={shippingClerkNav} title="Shipping Clerk Dashboard">
        <div className="wms-stat-grid-2">
          <StatCard icon="📤" value={ready} label="Ready to Ship" color="orange" />
          <StatCard icon="🚚" value={inTransit} label="In Transit" color="cyan" />
        </div>
        <Card><CardHeader title="Shipping Desk" /><CardBody><p className="text-sm text-slate-600">Process outgoing orders, prepare shipments, and track deliveries.</p></CardBody></Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
