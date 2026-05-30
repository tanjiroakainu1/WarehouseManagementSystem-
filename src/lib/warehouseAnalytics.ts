import type { WmsState, OrderStatus, TaskStatus } from '@/types';
import { CANDY_CHART, candyColor } from '@/lib/chartTheme';
import { getProductStock } from '@/store/helpers';

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pending',
  picking: 'Picking',
  packing: 'Packing',
  ready: 'Ready',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  pending: CANDY_CHART.amber,
  picking: CANDY_CHART.primary,
  packing: CANDY_CHART.secondary,
  ready: CANDY_CHART.tertiary,
  shipped: CANDY_CHART.peach,
  delivered: CANDY_CHART.success,
  cancelled: CANDY_CHART.danger,
};

const TASK_STATUS_COLORS: Record<TaskStatus, string> = {
  pending: CANDY_CHART.amber,
  in_progress: CANDY_CHART.primary,
  completed: CANDY_CHART.success,
  cancelled: '#94a3b8',
};

const CATEGORY_COLORS = CANDY_CHART.palette;

export function getOrderPipelineChart(state: WmsState) {
  return (Object.keys(ORDER_STATUS_LABELS) as OrderStatus[])
    .map((status) => ({
      name: ORDER_STATUS_LABELS[status],
      value: state.orders.filter((o) => o.status === status).length,
      fill: ORDER_STATUS_COLORS[status],
    }))
    .filter((d) => d.value > 0);
}

export function getTaskStatusChart(state: WmsState) {
  const labels: Record<TaskStatus, string> = {
    pending: 'Pending',
    in_progress: 'In Progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
  };
  return (Object.keys(labels) as TaskStatus[]).map((status) => ({
    name: labels[status],
    value: state.tasks.filter((t) => t.status === status).length,
    fill: TASK_STATUS_COLORS[status],
  }));
}

export function getInventoryByCategory(state: WmsState) {
  const categories = [...new Set(state.products.map((p) => p.category))];
  return categories.map((category, i) => {
    const products = state.products.filter((p) => p.category === category);
    const units = products.reduce((sum, p) => sum + getProductStock(state, p.id), 0);
    return {
      category,
      units,
      products: products.length,
      fill: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
    };
  });
}

export function getWeeklyThroughput(state: WmsState) {
  const buckets = new Map<string, { sortKey: string; week: string; orders: number; receipts: number; shipments: number; revenue: number }>();

  const weekKey = (date: string) => {
    const d = new Date(date);
    const start = new Date(d);
    start.setDate(d.getDate() - d.getDay());
    return start.toISOString().slice(0, 10);
  };

  const weekLabel = (key: string) =>
    new Date(key).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  const add = (date: string, field: 'orders' | 'receipts' | 'shipments', revenue = 0) => {
    const key = weekKey(date);
    const row = buckets.get(key) ?? { sortKey: key, week: weekLabel(key), orders: 0, receipts: 0, shipments: 0, revenue: 0 };
    row[field] += 1;
    row.revenue += revenue;
    buckets.set(key, row);
  };

  state.orders.forEach((o) => add(o.createdAt, 'orders', o.totalAmount));
  state.receivingRecords.forEach((r) => add(r.receivedAt, 'receipts'));
  state.shipments.forEach((s) => add(s.createdAt, 'shipments'));

  return [...buckets.values()].sort((a, b) => a.sortKey.localeCompare(b.sortKey));
}

export function getFulfillmentTrend(state: WmsState) {
  return [...state.orders]
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map((o, i) => ({
      name: `Order ${i + 1}`,
      order: o.orderNumber.slice(-6),
      amount: o.totalAmount,
      cumulative: state.orders
        .filter((x) => x.createdAt <= o.createdAt)
        .reduce((s, x) => s + x.totalAmount, 0),
    }));
}

export function getMovementHealth(state: WmsState) {
  return [
    { name: 'Pending', value: state.stockMovements.filter((m) => m.status === 'pending').length, fill: CANDY_CHART.amber },
    { name: 'Completed', value: state.stockMovements.filter((m) => m.status === 'completed').length, fill: CANDY_CHART.success },
    { name: 'Rejected', value: state.stockMovements.filter((m) => m.status === 'rejected').length, fill: CANDY_CHART.danger },
  ].filter((d) => d.value > 0);
}

export function getTopProductsByStock(state: WmsState) {
  return state.products
    .filter((p) => p.status === 'active')
    .map((p, i) => ({
      name: p.name.length > 18 ? `${p.name.slice(0, 16)}…` : p.name,
      stock: getProductStock(state, p.id),
      reorder: p.reorderLevel,
      fill: getProductStock(state, p.id) <= p.reorderLevel ? CANDY_CHART.danger : candyColor(i),
    }))
    .sort((a, b) => b.stock - a.stock);
}

export function getAnalyticsKpis(state: WmsState) {
  const totalRevenue = state.orders.reduce((s, o) => s + o.totalAmount, 0);
  const delivered = state.orders.filter((o) => o.status === 'delivered').length;
  const fulfillmentRate = state.orders.length
    ? Math.round(((delivered + state.orders.filter((o) => o.status === 'shipped').length) / state.orders.length) * 100)
    : 0;
  const avgOrder = state.orders.length ? totalRevenue / state.orders.length : 0;
  const onTimeTasks = state.tasks.filter((t) => t.status === 'completed').length;
  const taskCompletion = state.tasks.length ? Math.round((onTimeTasks / state.tasks.length) * 100) : 0;

  return {
    totalRevenue,
    fulfillmentRate,
    avgOrder,
    taskCompletion,
    activeShipments: state.shipments.filter((s) => ['dispatched', 'in_transit', 'preparing'].includes(s.status)).length,
    openPos: state.purchaseOrders.filter((p) => ['sent', 'confirmed'].includes(p.status)).length,
  };
}

export { ORDER_STATUS_COLORS, TASK_STATUS_COLORS, CATEGORY_COLORS };
