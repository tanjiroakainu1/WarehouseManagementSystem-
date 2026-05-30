import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Button, Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { warehouseManagerNav } from '@/lib/constants';
import { useWmsStore } from '@/store/useWmsStore';

export default function WarehouseManagerApprovals() {
  const stockMovements = useWmsStore((s) => s.stockMovements);
  const purchaseRequests = useWmsStore((s) => s.purchaseRequests);
  const products = useWmsStore((s) => s.products);
  const users = useWmsStore((s) => s.users);
  const approveMovement = useWmsStore((s) => s.approveMovement);
  const approvePR = useWmsStore((s) => s.approvePR);

  const pendingMovements = stockMovements.filter((m) => m.status === 'pending');
  const pendingPRs = purchaseRequests.filter((p) => p.status === 'pending');
  const productName = (id: number) => products.find((p) => p.id === id)?.name ?? '—';
  const userName = (id: number) => users.find((u) => u.id === id)?.fullName ?? '—';

  return (
    <ProtectedRoute roles={['warehouse_manager']}>
      <AppLayout navItems={warehouseManagerNav} title="Pending Approvals">
        <Card className="mb-6">
          <CardHeader title="Stock Movement Approvals" />
          <CardBody>
            {pendingMovements.length === 0 ? <EmptyState message="No pending movements" /> : (
              <Table headers={['Movement #', 'Product', 'Type', 'Qty', 'Requester', 'Actions']}>
                {pendingMovements.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{m.movementNumber}</td>
                    <td className="px-4 py-3">{productName(m.productId)}</td>
                    <td className="px-4 py-3 capitalize">{m.movementType}</td>
                    <td className="px-4 py-3">{m.quantity}</td>
                    <td className="px-4 py-3">{userName(m.requestedBy)}</td>
                    <td className="px-4 py-3 space-x-2">
                      <Button size="sm" variant="success" onClick={() => approveMovement(m.id, 'approve')}>Approve</Button>
                      <Button size="sm" variant="danger" onClick={() => { if (window.confirm('Reject this movement?')) approveMovement(m.id, 'reject'); }}>Reject</Button>
                    </td>
                  </tr>
                ))}
              </Table>
            )}
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Purchase Request Approvals" />
          <CardBody>
            {pendingPRs.length === 0 ? <EmptyState message="No pending purchase requests" /> : (
              <Table headers={['PR #', 'Product', 'Qty', 'Requester', 'Actions']}>
                {pendingPRs.map((pr) => (
                  <tr key={pr.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">{pr.requestNumber}</td>
                    <td className="px-4 py-3">{productName(pr.productId)}</td>
                    <td className="px-4 py-3">{pr.quantity}</td>
                    <td className="px-4 py-3">{userName(pr.requestedBy)}</td>
                    <td className="px-4 py-3 space-x-2">
                      <Button size="sm" variant="success" onClick={() => approvePR(pr.id, 'approve')}>Approve</Button>
                      <Button size="sm" variant="danger" onClick={() => { if (window.confirm('Reject this PR?')) approvePR(pr.id, 'reject'); }}>Reject</Button>
                    </td>
                  </tr>
                ))}
              </Table>
            )}
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
