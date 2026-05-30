import type { Role, User, WmsState } from '@/types';
import { candyColor, CANDY_CHART } from '@/lib/chartTheme';
import { getProductStock } from '@/store/helpers';
import {
  getInventoryByCategory,
  getOrderPipelineChart,
  getTaskStatusChart,
  getWeeklyThroughput,
} from '@/lib/warehouseAnalytics';

export type ChartSlice = { name: string; value: number; fill: string };
export type ChartBar = { name: string; value: number; fill?: string; [key: string]: string | number | undefined };

function countBy<T>(items: T[], keyFn: (item: T) => string): ChartSlice[] {
  const map = new Map<string, number>();
  items.forEach((item) => {
    const k = keyFn(item);
    map.set(k, (map.get(k) ?? 0) + 1);
  });
  return [...map.entries()].map(([name, value], i) => ({ name, value, fill: candyColor(i) }));
}

function forUser(state: WmsState, user: User) {
  return {
    super_admin: () => ({
      title: 'System Overview',
      subtitle: 'Users, audits & alerts',
      donut: countBy(state.users, (u) => u.role.replace(/_/g, ' ')),
      bars: countBy(state.auditLogs.slice(0, 12), (l) => l.action.replace(/_/g, ' ')).slice(0, 6),
      area: getWeeklyThroughput(state).map((w) => ({ name: w.week, value: w.orders + w.receipts })),
    }),
    warehouse_manager: () => ({
      title: 'Operations Pulse',
      subtitle: 'Live warehouse pipeline',
      donut: getOrderPipelineChart(state),
      bars: getTaskStatusChart(state),
      area: getWeeklyThroughput(state).map((w) => ({ name: w.week, orders: w.orders, receipts: w.receipts, shipments: w.shipments })),
    }),
    inventory_controller: () => ({
      title: 'Inventory Intelligence',
      subtitle: 'Stock & audit activity',
      donut: countBy(state.stockAdjustments, (a) => a.auditStatus),
      bars: getInventoryByCategory(state).map((c, i) => ({ name: c.category, value: c.units, fill: candyColor(i) })),
      area: state.products.map((p, i) => ({
        name: p.sku,
        value: getProductStock(state, p.id),
        fill: getProductStock(state, p.id) <= p.reorderLevel ? CANDY_CHART.danger : candyColor(i),
      })),
    }),
    receiving_clerk: () => ({
      title: 'Receiving Desk',
      subtitle: 'Inbound shipment flow',
      donut: countBy(state.receivingRecords, (r) => r.status),
      bars: state.receivingRecords.map((r, i) => ({ name: r.receiptNumber.slice(-8), value: state.receivingItems.filter((ri) => ri.receivingId === r.id).reduce((s, ri) => s + ri.receivedQty, 0), fill: candyColor(i) })),
      area: getWeeklyThroughput(state).map((w) => ({ name: w.week, value: w.receipts })),
    }),
    storekeeper: () => ({
      title: 'Floor Operations',
      subtitle: 'Tasks & movements',
      donut: countBy(state.tasks.filter((t) => t.assignedTo === user.id), (t) => t.status),
      bars: countBy(state.stockMovements, (m) => m.status),
      area: state.tasks.filter((t) => t.assignedTo === user.id).map((t, i) => ({ name: t.taskType, value: 1, fill: candyColor(i) })),
    }),
    shipping_clerk: () => ({
      title: 'Outbound Flow',
      subtitle: 'Orders & deliveries',
      donut: getOrderPipelineChart(state).filter((d) => ['Ready', 'Shipped', 'Delivered', 'Packing', 'Picking'].includes(d.name)),
      bars: countBy(state.shipments, (s) => s.status),
      area: getWeeklyThroughput(state).map((w) => ({ name: w.week, value: w.shipments })),
    }),
    procurement_officer: () => ({
      title: 'Procurement Pipeline',
      subtitle: 'PRs, POs & spend',
      donut: countBy(state.purchaseRequests, (p) => p.status),
      bars: state.purchaseOrders.map((po, i) => ({ name: po.poNumber.slice(-8), value: po.totalAmount, fill: candyColor(i) })),
      area: countBy(state.purchaseOrders, (p) => p.status).map((d, i) => ({ ...d, fill: candyColor(i) })),
    }),
    auditor: () => ({
      title: 'Compliance Lens',
      subtitle: 'Audit trail & adjustments',
      donut: countBy(state.stockAdjustments, (a) => a.auditStatus),
      bars: countBy(state.auditLogs, (l) => l.entityType ?? 'other').slice(0, 8),
      area: state.auditLogs.slice(-8).map((l, i) => ({ name: `#${l.id}`, value: 1, fill: candyColor(i) })),
    }),
    supplier: () => {
      const sup = state.suppliers.find((s) => s.userId === user.id);
      const pos = sup ? state.purchaseOrders.filter((p) => p.supplierId === sup.id) : [];
      return {
        title: 'Supplier Portal',
        subtitle: 'POs & invoices',
        donut: countBy(pos, (p) => p.status),
        bars: state.supplierInvoices.filter((i) => i.supplierId === sup?.id).map((inv, idx) => ({ name: inv.invoiceNumber.slice(-6), value: inv.amount, fill: candyColor(idx) })),
        area: pos.map((p, i) => ({ name: p.poNumber.slice(-6), value: p.totalAmount, fill: candyColor(i) })),
      };
    },
    customer: () => {
      const orders = state.orders.filter((o) => o.customerId === user.id);
      const shipments = state.shipments.filter((s) => orders.some((o) => o.id === s.orderId));
      return {
        title: 'My Shopping Pulse',
        subtitle: 'Orders & deliveries',
        donut: countBy(orders, (o) => o.status),
        bars: orders.map((o, i) => ({ name: o.orderNumber.slice(-6), value: o.totalAmount, fill: candyColor(i) })),
        area: countBy(shipments, (s) => s.status).map((d, i) => ({ ...d, fill: candyColor(i) })),
      };
    },
  };
}

export function getRoleCharts(role: Role, state: WmsState, user: User) {
  const builders = forUser(state, user);
  return builders[role]();
}
