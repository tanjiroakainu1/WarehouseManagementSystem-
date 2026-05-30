import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { procurementOfficerNav } from '@/lib/constants';
import { useWmsStore } from '@/store/useWmsStore';

export default function ProcurementSuppliers() {
  const suppliers = useWmsStore((s) => s.suppliers);

  return (
    <ProtectedRoute roles={['procurement_officer']}>
      <AppLayout navItems={procurementOfficerNav} title="Suppliers">
        <Card>
          <CardHeader title="Supplier Directory" />
          <CardBody>
            <Table headers={['Company', 'Contact', 'Email', 'Phone', 'Rating', 'Status']}>
              {suppliers.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold">{s.companyName}</td>
                  <td className="px-4 py-3">{s.contactPerson ?? '—'}</td>
                  <td className="px-4 py-3">{s.email ?? '—'}</td>
                  <td className="px-4 py-3">{s.phone ?? '—'}</td>
                  <td className="px-4 py-3">⭐ {s.rating}</td>
                  <td className="px-4 py-3"><Badge status={s.status} /></td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
