import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useWmsStore } from '@/store/useWmsStore';
import type { WmsState } from '@/types';
import * as sel from '@/lib/selectors';

const dataSlices = (s: ReturnType<typeof useWmsStore.getState>) => ({
  users: s.users,
  suppliers: s.suppliers,
  products: s.products,
  locations: s.locations,
  inventory: s.inventory,
  purchaseRequests: s.purchaseRequests,
  purchaseOrders: s.purchaseOrders,
  purchaseOrderItems: s.purchaseOrderItems,
  receivingRecords: s.receivingRecords,
  receivingItems: s.receivingItems,
  damagedGoods: s.damagedGoods,
  stockMovements: s.stockMovements,
  stockAdjustments: s.stockAdjustments,
  stockAudits: s.stockAudits,
  stockAuditItems: s.stockAuditItems,
  tasks: s.tasks,
  orders: s.orders,
  orderItems: s.orderItems,
  shipments: s.shipments,
  supplierInvoices: s.supplierInvoices,
  auditLogs: s.auditLogs,
  notifications: s.notifications,
  backupLogs: s.backupLogs,
  settings: s.settings,
  currentUserId: s.currentUserId,
  nextIds: s.nextIds,
});

/** Single hook — all pages read live data from the same localStorage-backed store */
export function useWmsData() {
  const data = useWmsStore(useShallow(dataSlices));

  const actions = useWmsStore(useShallow((s) => ({
    login: s.login,
    register: s.register,
    logout: s.logout,
    markNotificationRead: s.markNotificationRead,
    updateUserStatus: s.updateUserStatus,
    saveSetting: s.saveSetting,
    createBackup: s.createBackup,
    restoreBackup: s.restoreBackup,
    resetStore: s.resetStore,
    approveMovement: s.approveMovement,
    approvePR: s.approvePR,
    assignTask: s.assignTask,
    adjustStock: s.adjustStock,
    startAudit: s.startAudit,
    completeAudit: s.completeAudit,
    createReceiving: s.createReceiving,
    verifyReceiving: s.verifyReceiving,
    createMovement: s.createMovement,
    updateTask: s.updateTask,
    pickOrder: s.pickOrder,
    markPacked: s.markPacked,
    createShipment: s.createShipment,
    updateShipmentStatus: s.updateShipmentStatus,
    createPR: s.createPR,
    createPO: s.createPO,
    confirmPO: s.confirmPO,
    submitInvoice: s.submitInvoice,
    createOrder: s.createOrder,
    getStock: s.getStock,
  })));

  const state = data as WmsState;
  const currentUser = useMemo(
    () => data.users.find((u) => u.id === data.currentUserId) ?? null,
    [data.users, data.currentUserId]
  );

  return {
    ...data,
    ...actions,
    currentUser,
    stats: useMemo(() => sel.stats(state), [
      data.products, data.inventory, data.orders, data.purchaseOrders,
      data.stockMovements, data.tasks, data.receivingRecords,
    ]),
    lowStockProducts: useMemo(() => sel.lowStock(state), [data.products, data.inventory]),
    unreadNotifications: useMemo(() => sel.unreadForUser(state, data.currentUserId), [data.notifications, data.currentUserId]),
    ordersWithCustomer: useMemo(() => sel.ordersWithCustomer(state), [data.orders, data.users]),
    purchaseOrdersWithSupplier: useMemo(() => sel.purchaseOrdersWithSupplier(state), [data.purchaseOrders, data.suppliers]),
    receivingWithMeta: useMemo(() => sel.receivingWithMeta(state), [data.receivingRecords, data.users, data.suppliers]),
    movementsWithMeta: useMemo(() => sel.movementsWithMeta(state), [data.stockMovements, data.products, data.users]),
    adjustmentsWithMeta: useMemo(() => sel.adjustmentsWithMeta(state), [data.stockAdjustments, data.products, data.users]),
    inventoryWithMeta: useMemo(() => sel.inventoryWithMeta(state), [data.inventory, data.products, data.locations]),
    productStockMap: useMemo(() => sel.productStockMap(state), [data.inventory, data.products]),
    activeProducts: useMemo(() => sel.activeProducts(state), [data.products]),
    activeSuppliers: useMemo(() => sel.activeSuppliers(state), [data.suppliers]),
    userName: (id: number | null | undefined) => sel.userName(state, id),
    productName: (id: number) => sel.productName(state, id),
    supplierName: (id: number) => sel.supplierName(state, id),
    supplierPOs: (userId: number) => sel.supplierPOs(state, userId),
    customerOrders: (userId: number) => sel.customerOrders(state, userId),
    customerShipments: (userId: number) => sel.customerShipments(state, userId),
    usersByRole: (role: Parameters<typeof sel.usersByRole>[1]) => sel.usersByRole(state, role),
    receivingItemsFor: (id: number) => sel.receivingItemsFor(state, id),
    orderItemsFor: (id: number) => sel.orderItemsFor(state, id),
  };
}

export type WmsData = ReturnType<typeof useWmsData>;
