import type { WmsState, User, Product, Supplier, Order, PurchaseOrder, ReceivingRecord, StockMovement, StockAdjustment } from '@/types';
import { getDashboardStats, getLowStockProducts, getProductStock, getSupplierByUserId } from '@/store/helpers';

export type PersistedState = Omit<WmsState, never>;

export const STORAGE_KEY = 'primeflow-wms';

export function getPersistedSlice(state: WmsState): PersistedState {
  return {
    users: state.users,
    suppliers: state.suppliers,
    products: state.products,
    locations: state.locations,
    inventory: state.inventory,
    purchaseRequests: state.purchaseRequests,
    purchaseOrders: state.purchaseOrders,
    purchaseOrderItems: state.purchaseOrderItems,
    receivingRecords: state.receivingRecords,
    receivingItems: state.receivingItems,
    damagedGoods: state.damagedGoods,
    stockMovements: state.stockMovements,
    stockAdjustments: state.stockAdjustments,
    stockAudits: state.stockAudits,
    stockAuditItems: state.stockAuditItems,
    tasks: state.tasks,
    orders: state.orders,
    orderItems: state.orderItems,
    shipments: state.shipments,
    supplierInvoices: state.supplierInvoices,
    auditLogs: state.auditLogs,
    notifications: state.notifications,
    backupLogs: state.backupLogs,
    settings: state.settings,
    currentUserId: state.currentUserId,
    nextIds: state.nextIds,
  };
}

export function userName(state: WmsState, id: number | null | undefined): string {
  if (!id) return '—';
  return state.users.find((u) => u.id === id)?.fullName ?? '—';
}

export function productName(state: WmsState, id: number): string {
  return state.products.find((p) => p.id === id)?.name ?? '—';
}

export function supplierName(state: WmsState, id: number): string {
  return state.suppliers.find((s) => s.id === id)?.companyName ?? '—';
}

export function locationCode(state: WmsState, id: number | null): string {
  if (!id) return 'Unassigned';
  return state.locations.find((l) => l.id === id)?.binCode ?? '—';
}

export function ordersWithCustomer(state: WmsState): (Order & { customerName: string })[] {
  return state.orders.map((o) => ({ ...o, customerName: userName(state, o.customerId) }));
}

export function purchaseOrdersWithSupplier(state: WmsState): (PurchaseOrder & { supplierName: string })[] {
  return state.purchaseOrders.map((po) => ({ ...po, supplierName: supplierName(state, po.supplierId) }));
}

export function receivingWithMeta(state: WmsState): (ReceivingRecord & { receiverName: string; supplierLabel: string })[] {
  return state.receivingRecords.map((r) => ({
    ...r,
    receiverName: userName(state, r.receivedBy),
    supplierLabel: r.supplierId ? supplierName(state, r.supplierId) : '—',
  }));
}

export function movementsWithMeta(state: WmsState): (StockMovement & { productName: string; requesterName: string })[] {
  return state.stockMovements.map((m) => ({
    ...m,
    productName: productName(state, m.productId),
    requesterName: userName(state, m.requestedBy),
  }));
}

export function adjustmentsWithMeta(state: WmsState): (StockAdjustment & { productName: string; adjusterName: string })[] {
  return state.stockAdjustments.map((a) => ({
    ...a,
    productName: productName(state, a.productId),
    adjusterName: userName(state, a.adjustedBy),
  }));
}

export function inventoryWithMeta(state: WmsState) {
  return state.inventory.map((row) => {
    const product = state.products.find((p) => p.id === row.productId);
    return {
      ...row,
      sku: product?.sku ?? '—',
      name: product?.name ?? '—',
      category: product?.category ?? '—',
      reorderLevel: product?.reorderLevel ?? 0,
      binCode: locationCode(state, row.locationId),
    };
  });
}

export function productStockMap(state: WmsState): Record<number, number> {
  const map: Record<number, number> = {};
  state.products.forEach((p) => { map[p.id] = getProductStock(state, p.id); });
  return map;
}

export function supplierPOs(state: WmsState, userId: number): PurchaseOrder[] {
  const sup = getSupplierByUserId(state, userId);
  if (!sup) return [];
  return state.purchaseOrders.filter((p) => p.supplierId === sup.id);
}

export function customerOrders(state: WmsState, userId: number): Order[] {
  return state.orders.filter((o) => o.customerId === userId);
}

export function customerShipments(state: WmsState, userId: number) {
  const orderIds = new Set(customerOrders(state, userId).map((o) => o.id));
  return state.shipments
    .filter((s) => orderIds.has(s.orderId))
    .map((s) => {
      const order = state.orders.find((o) => o.id === s.orderId);
      return { ...s, orderNumber: order?.orderNumber ?? '—' };
    });
}

export function unreadForUser(state: WmsState, userId: number | null) {
  if (!userId) return [];
  return state.notifications.filter((n) => n.userId === userId && !n.isRead).slice(0, 10);
}

export function stats(state: WmsState) {
  return getDashboardStats(state);
}

export function lowStock(state: WmsState) {
  return getLowStockProducts(state);
}

export function usersByRole(state: WmsState, role: User['role']) {
  return state.users.filter((u) => u.role === role && u.status === 'active');
}

export function activeProducts(state: WmsState): Product[] {
  return state.products.filter((p) => p.status === 'active');
}

export function activeSuppliers(state: WmsState): Supplier[] {
  return state.suppliers.filter((s) => s.status === 'active');
}

export function receivingItemsFor(state: WmsState, receivingId: number) {
  return state.receivingItems
    .filter((i) => i.receivingId === receivingId)
    .map((i) => ({ ...i, productName: productName(state, i.productId) }));
}

export function orderItemsFor(state: WmsState, orderId: number) {
  return state.orderItems
    .filter((i) => i.orderId === orderId)
    .map((i) => ({ ...i, productName: productName(state, i.productId), unitPrice: state.products.find((p) => p.id === i.productId)?.unitPrice ?? 0 }));
}
