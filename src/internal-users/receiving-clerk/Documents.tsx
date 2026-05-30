import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardBody, Table } from '@/components/ui';
import { receivingClerkNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsData } from '@/hooks/useWmsData';

export default function ReceivingClerkDocuments() {
  const { receivingWithMeta, receivingItemsFor, purchaseOrdersWithSupplier } = useWmsData();

  return (
    <ProtectedRoute roles={['receiving_clerk']}>
      <AppLayout navItems={receivingClerkNav} title="Documents">
        {receivingWithMeta.map((r) => (
          <Card key={r.id} className="mb-6">
            <CardHeader title={`Receipt: ${r.receiptNumber}`} action={<Badge status={r.status} />} />
            <CardBody>
              <p className="mb-3 text-sm text-slate-600">
                <strong>Receiver:</strong> {r.receiverName} | <strong>Supplier:</strong> {r.supplierLabel} | <strong>Date:</strong> {formatDate(r.receivedAt)}
              </p>
              <Table headers={['Product', 'Expected', 'Received', 'Damaged']}>
                {receivingItemsFor(r.id).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{item.productName}</td>
                    <td className="px-4 py-3">{item.expectedQty}</td>
                    <td className="px-4 py-3">{item.receivedQty}</td>
                    <td className="px-4 py-3">{item.damagedQty}</td>
                  </tr>
                ))}
              </Table>
            </CardBody>
          </Card>
        ))}
        <Card>
          <CardHeader title="Related Purchase Orders" />
          <CardBody>
            <Table headers={['PO #', 'Supplier', 'Status', 'Expected', 'Created']}>
              {purchaseOrdersWithSupplier.map((po) => (
                <tr key={po.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{po.poNumber}</td>
                  <td className="px-4 py-3">{po.supplierName}</td>
                  <td className="px-4 py-3"><Badge status={po.status} /></td>
                  <td className="px-4 py-3">{po.expectedDelivery ?? '—'}</td>
                  <td className="px-4 py-3">{formatDate(po.createdAt)}</td>
                </tr>
              ))}
            </Table>
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
