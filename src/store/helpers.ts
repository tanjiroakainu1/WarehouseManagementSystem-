import type { Role, WmsState, DashboardStats, Product } from '@/types';
import { generateNumber, now } from '@/lib/utils';

export function getProductStock(state: WmsState, productId: number): number {
  return state.inventory.filter((i) => i.productId === productId).reduce((s, i) => s + i.quantity, 0);
}

export function getLowStockProducts(state: WmsState): (Product & { totalQty: number })[] {
  return state.products
    .filter((p) => p.status === 'active')
    .map((p) => ({ ...p, totalQty: getProductStock(state, p.id) }))
    .filter((p) => p.totalQty <= p.reorderLevel)
    .sort((a, b) => a.totalQty - b.totalQty);
}

export function getDashboardStats(state: WmsState): DashboardStats {
  return {
    totalProducts: state.products.filter((p) => p.status === 'active').length,
    totalStock: state.inventory.reduce((s, i) => s + i.quantity, 0),
    pendingOrders: state.orders.filter((o) => ['pending', 'picking', 'packing'].includes(o.status)).length,
    pendingPos: state.purchaseOrders.filter((p) => ['sent', 'confirmed'].includes(p.status)).length,
    pendingMovements: state.stockMovements.filter((m) => m.status === 'pending').length,
    lowStock: getLowStockProducts(state).length,
    activeTasks: state.tasks.filter((t) => ['pending', 'in_progress'].includes(t.status)).length,
    pendingReceipts: state.receivingRecords.filter((r) => ['pending', 'verified'].includes(r.status)).length,
  };
}

export function updateInventory(
  state: WmsState,
  productId: number,
  quantityChange: number,
  locationId?: number | null
): WmsState['inventory'] {
  const inventory = [...state.inventory];
  if (locationId) {
    const idx = inventory.findIndex((i) => i.productId === productId && i.locationId === locationId);
    if (idx >= 0) {
      inventory[idx] = { ...inventory[idx], quantity: Math.max(0, inventory[idx].quantity + quantityChange) };
    } else if (quantityChange > 0) {
      inventory.push({ id: state.nextIds.inventory++, productId, locationId, quantity: quantityChange });
    }
  } else {
    const idx = inventory.findIndex((i) => i.productId === productId);
    if (idx >= 0) {
      inventory[idx] = { ...inventory[idx], quantity: Math.max(0, inventory[idx].quantity + quantityChange) };
    }
  }
  return inventory;
}

export function nextId(state: WmsState, key: string): number {
  return state.nextIds[key] ?? 1;
}

export function bumpId(state: WmsState, key: string): WmsState['nextIds'] {
  return { ...state.nextIds, [key]: (state.nextIds[key] ?? 1) + 1 };
}

export function logAudit(
  state: WmsState,
  userId: number | null,
  action: string,
  entityType?: string,
  entityId?: number | null,
  details?: string
) {
  const id = state.nextIds.auditLog;
  return {
    auditLogs: [
      ...state.auditLogs,
      { id, userId, action, entityType: entityType ?? null, entityId: entityId ?? null, details: details ?? null, createdAt: now() },
    ],
    nextIds: { ...state.nextIds, auditLog: id + 1 },
  };
}

export function notifyUser(state: WmsState, userId: number, title: string, message: string, link?: string) {
  const id = state.nextIds.notification;
  return {
    notifications: [
      ...state.notifications,
      { id, userId, title, message, link: link ?? null, isRead: false, createdAt: now() },
    ],
    nextIds: { ...state.nextIds, notification: id + 1 },
  };
}

export function notifyRole(state: WmsState, role: Role, title: string, message: string, link?: string) {
  let s = state;
  for (const u of state.users.filter((u) => u.role === role && u.status === 'active')) {
    const n = notifyUser(s, u.id, title, message, link);
    s = { ...s, ...n };
  }
  return { notifications: s.notifications, nextIds: s.nextIds };
}

export function getUserById(state: WmsState, id: number) {
  return state.users.find((u) => u.id === id);
}

export function getProductById(state: WmsState, id: number) {
  return state.products.find((p) => p.id === id);
}

export function getSupplierByUserId(state: WmsState, userId: number) {
  return state.suppliers.find((s) => s.userId === userId);
}

export function generateDocNumber(prefix: string): string {
  return generateNumber(prefix);
}
