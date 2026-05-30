import type { Role, User, WmsState } from '@/types';

export interface ProfileStat {
  icon: string;
  label: string;
  value: number | string;
  color: 'blue' | 'green' | 'orange' | 'purple' | 'cyan' | 'red';
}

export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  super_admin: 'Full system administrator with access to users, roles, settings, reports, and backups.',
  warehouse_manager: 'Oversees warehouse operations, approvals, task assignments, and performance analytics.',
  inventory_controller: 'Maintains accurate stock levels, conducts audits, and manages inventory adjustments.',
  receiving_clerk: 'Records incoming shipments, verifies delivered items, and reports damaged goods.',
  storekeeper: 'Handles storage, order picking, packing, and internal stock transfers on the warehouse floor.',
  shipping_clerk: 'Processes outgoing orders, prepares shipping documents, and tracks deliveries.',
  procurement_officer: 'Manages purchase requests, purchase orders, suppliers, and stock replenishment.',
  auditor: 'Read-only access to review inventory records, transactions, and compliance audit trails.',
  supplier: 'External partner portal for purchase orders, delivery confirmations, schedules, and invoices.',
  customer: 'External customer portal for placing orders, viewing shipments, and tracking deliveries.',
};

export function getRoleProfileStats(user: User, state: WmsState): ProfileStat[] {
  const id = user.id;
  const unread = state.notifications.filter((n) => n.userId === id && !n.isRead).length;

  switch (user.role) {
    case 'super_admin':
      return [
        { icon: '👥', label: 'System Users', value: state.users.length, color: 'blue' },
        { icon: '🔍', label: 'My Audit Actions', value: state.auditLogs.filter((l) => l.userId === id).length, color: 'purple' },
        { icon: '🔔', label: 'Unread Alerts', value: unread, color: 'orange' },
      ];
    case 'warehouse_manager':
      return [
        { icon: '📋', label: 'Tasks Assigned', value: state.tasks.filter((t) => t.assignedBy === id).length, color: 'blue' },
        { icon: '✅', label: 'PRs Approved', value: state.purchaseRequests.filter((p) => p.approvedBy === id).length, color: 'green' },
        { icon: '🔄', label: 'Movements Approved', value: state.stockMovements.filter((m) => m.approvedBy === id).length, color: 'cyan' },
      ];
    case 'inventory_controller':
      return [
        { icon: '🔧', label: 'Adjustments Made', value: state.stockAdjustments.filter((a) => a.adjustedBy === id).length, color: 'orange' },
        { icon: '🔍', label: 'Audits Conducted', value: state.stockAudits.filter((a) => a.conductedBy === id).length, color: 'purple' },
        { icon: '🔔', label: 'Unread Alerts', value: unread, color: 'blue' },
      ];
    case 'receiving_clerk':
      return [
        { icon: '📥', label: 'Receipts Recorded', value: state.receivingRecords.filter((r) => r.receivedBy === id).length, color: 'blue' },
        { icon: '⚠️', label: 'Damaged Reports', value: state.damagedGoods.filter((d) => d.reportedBy === id).length, color: 'orange' },
        { icon: '🔔', label: 'Unread Alerts', value: unread, color: 'cyan' },
      ];
    case 'storekeeper':
      return [
        { icon: '📋', label: 'Active Tasks', value: state.tasks.filter((t) => t.assignedTo === id && t.status !== 'completed').length, color: 'blue' },
        { icon: '🔄', label: 'Movements Requested', value: state.stockMovements.filter((m) => m.requestedBy === id).length, color: 'cyan' },
        { icon: '✅', label: 'Completed Tasks', value: state.tasks.filter((t) => t.assignedTo === id && t.status === 'completed').length, color: 'green' },
      ];
    case 'shipping_clerk':
      return [
        { icon: '📤', label: 'Orders Ready to Ship', value: state.orders.filter((o) => o.status === 'ready').length, color: 'orange' },
        { icon: '🚚', label: 'Active Shipments', value: state.shipments.filter((s) => ['dispatched', 'in_transit'].includes(s.status)).length, color: 'cyan' },
        { icon: '🔔', label: 'Unread Alerts', value: unread, color: 'blue' },
      ];
    case 'procurement_officer':
      return [
        { icon: '📝', label: 'Purchase Requests', value: state.purchaseRequests.filter((p) => p.requestedBy === id).length, color: 'blue' },
        { icon: '🛒', label: 'Purchase Orders', value: state.purchaseOrders.filter((p) => p.createdBy === id).length, color: 'green' },
        { icon: '⏳', label: 'Pending PRs', value: state.purchaseRequests.filter((p) => p.requestedBy === id && p.status === 'pending').length, color: 'orange' },
      ];
    case 'auditor':
      return [
        { icon: '🔍', label: 'Audit Log Entries', value: state.auditLogs.length, color: 'blue' },
        { icon: '🔧', label: 'Pending Adjustments', value: state.stockAdjustments.filter((a) => a.auditStatus === 'pending').length, color: 'orange' },
        { icon: '🔔', label: 'Unread Alerts', value: unread, color: 'purple' },
      ];
    case 'supplier': {
      const sup = state.suppliers.find((s) => s.userId === id);
      const poCount = sup ? state.purchaseOrders.filter((p) => p.supplierId === sup.id).length : 0;
      return [
        { icon: '🛒', label: 'Purchase Orders', value: poCount, color: 'blue' },
        { icon: '💰', label: 'Invoices Submitted', value: state.supplierInvoices.filter((i) => i.supplierId === sup?.id).length, color: 'green' },
        { icon: '⭐', label: 'Supplier Rating', value: sup?.rating ?? '—', color: 'orange' },
      ];
    }
    case 'customer':
      return [
        { icon: '🛍️', label: 'My Orders', value: state.orders.filter((o) => o.customerId === id).length, color: 'blue' },
        { icon: '📦', label: 'My Shipments', value: state.shipments.filter((s) => state.orders.some((o) => o.customerId === id && o.id === s.orderId)).length, color: 'cyan' },
        { icon: '🔔', label: 'Unread Alerts', value: unread, color: 'orange' },
      ];
    default:
      return [];
  }
}
