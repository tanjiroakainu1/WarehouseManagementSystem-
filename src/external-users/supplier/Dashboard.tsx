import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StatCard, Card, CardHeader, CardBody } from '@/components/ui';
import { supplierNav } from '@/lib/constants';
import { useWmsData } from '@/hooks/useWmsData';

export default function SupplierDashboard() {
  const { currentUser, supplierPOs, suppliers } = useWmsData();
  const sup = suppliers.find((s) => s.userId === currentUser?.id);
  const myPOs = currentUser ? supplierPOs(currentUser.id) : [];

  return (
    <ProtectedRoute roles={['supplier']}>
      <AppLayout navItems={supplierNav} title="Supplier Dashboard">
        <div className="wms-stat-grid-2">
          <StatCard icon="🛒" value={myPOs.length} label="Purchase Orders" color="blue" />
          <StatCard icon="✅" value={myPOs.filter((p) => p.status === 'confirmed').length} label="Confirmed" color="green" />
        </div>
        <Card>
          <CardHeader title={`Welcome, ${sup?.companyName ?? currentUser?.fullName ?? 'Supplier'}`} />
          <CardBody><p className="text-sm text-slate-600">View purchase orders, confirm deliveries, and submit invoices. Data syncs live from localStorage across all roles.</p></CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
