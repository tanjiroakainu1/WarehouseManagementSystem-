import { useMemo } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Badge } from '@/components/ui/Badge';
import { Card, CardBody, CardHeader, StatCard } from '@/components/ui';
import { PERMISSION_MATRIX, ROLE_ICONS, ROLE_LABELS } from '@/lib/constants';
import { getRoleProfileStats, ROLE_DESCRIPTIONS } from '@/lib/profileStats';
import { useWmsData } from '@/hooks/useWmsData';
import { formatDate } from '@/lib/utils';
import type { NavItem, Role, WmsState } from '@/types';

function InfoRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col gap-1 border-b border-orange-100 py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm font-medium text-orange-400">{label}</span>
      <span className="text-sm font-semibold text-orange-900">{value}</span>
    </div>
  );
}

export function ProfilePage({ role, navItems }: { role: Role; navItems: NavItem[] }) {
  const data = useWmsData();
  const { currentUser } = data;

  const activityStats = useMemo(() => {
    if (!currentUser) return [];
    const state = {
      users: data.users,
      suppliers: data.suppliers,
      products: data.products,
      locations: data.locations,
      inventory: data.inventory,
      purchaseRequests: data.purchaseRequests,
      purchaseOrders: data.purchaseOrders,
      purchaseOrderItems: data.purchaseOrderItems,
      receivingRecords: data.receivingRecords,
      receivingItems: data.receivingItems,
      damagedGoods: data.damagedGoods,
      stockMovements: data.stockMovements,
      stockAdjustments: data.stockAdjustments,
      stockAudits: data.stockAudits,
      stockAuditItems: data.stockAuditItems,
      tasks: data.tasks,
      orders: data.orders,
      orderItems: data.orderItems,
      shipments: data.shipments,
      supplierInvoices: data.supplierInvoices,
      auditLogs: data.auditLogs,
      notifications: data.notifications,
      backupLogs: data.backupLogs,
      settings: data.settings,
      currentUserId: data.currentUserId,
      nextIds: data.nextIds,
    } satisfies WmsState;
    return getRoleProfileStats(currentUser, state);
  }, [
    currentUser,
    data.users, data.tasks, data.purchaseRequests, data.stockMovements,
    data.stockAdjustments, data.stockAudits, data.receivingRecords, data.damagedGoods,
    data.orders, data.shipments, data.purchaseOrders, data.supplierInvoices,
    data.suppliers, data.auditLogs, data.notifications,
  ]);

  const supplier = useMemo(
    () => (currentUser?.role === 'supplier' ? data.suppliers.find((s) => s.userId === currentUser.id) : null),
    [currentUser, data.suppliers]
  );

  if (!currentUser) return null;

  return (
    <ProtectedRoute roles={[role]}>
      <AppLayout navItems={navItems} title="My Profile">
        <div className="mb-4 overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-md sm:mb-6">
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-6 sm:px-6 sm:py-8">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-2xl font-bold text-white backdrop-blur sm:h-20 sm:w-20 sm:text-3xl">
                {currentUser.fullName[0]}
              </div>
              <div className="min-w-0 text-white">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold sm:text-2xl">{currentUser.fullName}</h2>
                  <Badge status={currentUser.status} />
                </div>
                <p className="flex flex-wrap items-center gap-2 text-sm opacity-90">
                  <span>{ROLE_ICONS[currentUser.role]}</span>
                  {ROLE_LABELS[currentUser.role]}
                </p>
              </div>
            </div>
          </div>
          <div className="px-4 py-3 sm:px-6 sm:py-4">
            <p className="text-sm text-orange-800/80">{ROLE_DESCRIPTIONS[currentUser.role]}</p>
          </div>
        </div>

        <div className="wms-stat-grid-3">
          {activityStats.map((stat) => (
            <StatCard key={stat.label} icon={stat.icon} value={stat.value} label={stat.label} color={stat.color} />
          ))}
        </div>

        <div className="wms-content-grid">
          <Card>
            <CardHeader title="Account Information" />
            <CardBody>
              <InfoRow label="User ID" value={`#${currentUser.id}`} />
              <InfoRow label="Username" value={currentUser.username} />
              <InfoRow label="Email" value={currentUser.email} />
              <InfoRow label="Full Name" value={currentUser.fullName} />
              <InfoRow label="Role" value={ROLE_LABELS[currentUser.role]} />
              <InfoRow label="Status" value={currentUser.status} />
              <InfoRow label="Member Since" value={formatDate(currentUser.createdAt)} />
              <InfoRow label="Last Login" value={formatDate(currentUser.lastLogin)} />
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Role Permissions" />
            <CardBody>
              <ul className="space-y-2">
                {PERMISSION_MATRIX[currentUser.role].map((permission) => (
                  <li key={permission} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="mt-0.5 text-emerald-500">✓</span>
                    {permission}
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>

          {supplier && (
            <Card className="lg:col-span-2">
              <CardHeader title="Supplier Company Details" />
              <CardBody>
                <div className="grid gap-0 sm:grid-cols-2">
                  <InfoRow label="Company" value={supplier.companyName} />
                  <InfoRow label="Contact" value={supplier.contactPerson ?? '—'} />
                  <InfoRow label="Phone" value={supplier.phone ?? '—'} />
                  <InfoRow label="Email" value={supplier.email ?? '—'} />
                  <InfoRow label="Rating" value={`${supplier.rating} / 5`} />
                  <InfoRow label="Status" value={supplier.status} />
                  <div className="col-span-full border-b border-slate-100 py-3 last:border-0">
                    <span className="mb-1 block text-sm font-medium text-slate-500">Address</span>
                    <span className="text-sm font-semibold text-slate-900">{supplier.address ?? '—'}</span>
                  </div>
                </div>
              </CardBody>
            </Card>
          )}

          {currentUser.role === 'customer' && (
            <Card className="lg:col-span-2">
              <CardHeader title="Customer Portal" />
              <CardBody>
                <InfoRow label="Account Type" value="External Customer" />
                <InfoRow label="Warehouse" value={data.settings.warehouseName} />
                <InfoRow
                  label="Recent Shipping Address"
                  value={data.orders.find((o) => o.customerId === currentUser.id)?.shippingAddress ?? 'No orders yet'}
                />
              </CardBody>
            </Card>
          )}

          {currentUser.role !== 'supplier' && currentUser.role !== 'customer' && (
            <Card className="lg:col-span-2">
              <CardHeader title="Warehouse Assignment" />
              <CardBody>
                <InfoRow label="Warehouse" value={data.settings.warehouseName} />
                <InfoRow label="Location" value={data.settings.warehouseAddress} />
                <InfoRow label="Employee Type" value="Internal Staff" />
              </CardBody>
            </Card>
          )}
        </div>
      </AppLayout>
    </ProtectedRoute>
  );
}
