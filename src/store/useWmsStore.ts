import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Role, WmsState, Task, User } from '@/types';
import { initialState } from '@/lib/seed';
import { getPersistedSlice, STORAGE_KEY, type PersistedState } from '@/lib/selectors';
import {
  getDashboardStats, getLowStockProducts, getProductStock, updateInventory,
  logAudit, notifyUser, notifyRole,   getSupplierByUserId, generateDocNumber,
} from '@/store/helpers';
import { now } from '@/lib/utils';

interface WmsStore extends WmsState {
  login: (username: string, password: string) => { ok: boolean; message?: string };
  register: (data: { username: string; email: string; password: string; fullName: string; role: Role }) => { ok: boolean; message?: string };
  logout: () => void;
  getCurrentUser: () => User | null;
  getStats: () => ReturnType<typeof getDashboardStats>;
  getLowStock: () => ReturnType<typeof getLowStockProducts>;
  getStock: (productId: number) => number;
  markNotificationRead: (id: number) => void;
  getUnreadNotifications: () => WmsState['notifications'];
  updateUserStatus: (userId: number, status: 'active' | 'inactive') => void;
  saveSetting: (key: keyof WmsState['settings'], value: string) => void;
  createBackup: () => void;
  restoreBackup: (backupId: number) => { ok: boolean; message?: string };
  resetStore: () => void;
  approveMovement: (movementId: number, decision: 'approve' | 'reject') => void;
  approvePR: (prId: number, decision: 'approve' | 'reject') => void;
  assignTask: (task: Omit<Task, 'id' | 'assignedBy' | 'status' | 'createdAt' | 'completedAt' | 'relatedOrderId'>) => void;
  adjustStock: (productId: number, newQuantity: number, reason: string) => void;
  startAudit: (counts: Record<number, number>) => void;
  completeAudit: (auditId: number) => void;
  createReceiving: (data: { poId?: number; supplierId: number; notes: string; items: { productId: number; expectedQty: number; receivedQty: number; damagedQty: number }[] }) => void;
  verifyReceiving: (receivingId: number) => void;
  createMovement: (data: { productId: number; fromLocationId: number; toLocationId: number; quantity: number; movementType: 'transfer'; notes: string }) => void;
  updateTask: (taskId: number, status: Task['status']) => void;
  pickOrder: (orderId: number) => void;
  markPacked: (orderId: number) => void;
  createShipment: (orderId: number, carrier: string, trackingNumber: string) => void;
  updateShipmentStatus: (shipmentId: number, status: 'in_transit' | 'delivered' | 'returned') => void;
  createPR: (productId: number, quantity: number, reason: string) => void;
  createPO: (data: { supplierId: number; productId: number; quantity: number; unitPrice: number; expectedDelivery: string }) => void;
  confirmPO: (poId: number) => void;
  submitInvoice: (poId: number, invoiceNumber: string, amount: number) => void;
  createOrder: (productId: number, quantity: number, shippingAddress: string) => void;
}

export const useWmsStore = create<WmsStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      getCurrentUser: () => {
        const { currentUserId, users } = get();
        return users.find((u) => u.id === currentUserId) ?? null;
      },

      getStats: () => getDashboardStats(get()),
      getLowStock: () => getLowStockProducts(get()),
      getStock: (productId) => getProductStock(get(), productId),

      getUnreadNotifications: () => {
        const user = get().getCurrentUser();
        if (!user) return [];
        return get().notifications.filter((n) => n.userId === user.id && !n.isRead).slice(0, 10);
      },

      login: (username, password) => {
        const user = get().users.find(
          (u) => (u.username === username || u.email === username) && u.status === 'active'
        );
        if (!user || user.password !== password) return { ok: false, message: 'Invalid username or password.' };
        const audit = logAudit(get(), user.id, 'login', 'user', user.id, 'User logged in');
        set({ currentUserId: user.id, ...audit, users: get().users.map((u) => u.id === user.id ? { ...u, lastLogin: now() } : u) });
        return { ok: true };
      },

      register: (data) => {
        if (data.role !== 'customer')
          return { ok: false, message: 'Public registration is for customers only. Contact an administrator for staff access.' };
        if (get().users.some((u) => u.username === data.username || u.email === data.email))
          return { ok: false, message: 'Username or email already exists.' };
        const id = get().nextIds.user;
        const user: User = { id, ...data, role: 'customer', status: 'active', createdAt: now(), lastLogin: null };
        let state: WmsState = { ...get(), users: [...get().users, user], nextIds: { ...get().nextIds, user: id + 1 } };
        const audit = logAudit(state, id, 'register', 'user', id, 'New customer registered');
        const notif = notifyRole({ ...state, ...audit }, 'super_admin', 'New Customer Registered', `${data.fullName} registered as customer`, '/internal-users/super-admin/users');
        set({ ...state, ...audit, ...notif });
        return { ok: true };
      },

      logout: () => set({ currentUserId: null }),

      markNotificationRead: (id) => {
        const user = get().getCurrentUser();
        set({ notifications: get().notifications.map((n) => n.id === id && n.userId === user?.id ? { ...n, isRead: true } : n) });
      },

      updateUserStatus: (userId, status) => {
        const user = get().getCurrentUser();
        if (!user || userId === user.id) return;
        const audit = logAudit(get(), user.id, 'update_user_status', 'user', userId, `Status changed to ${status}`);
        set({ users: get().users.map((u) => u.id === userId ? { ...u, status } : u), ...audit });
      },

      saveSetting: (key, value) => {
        const user = get().getCurrentUser();
        const audit = logAudit(get(), user?.id ?? null, 'update_setting', 'setting', null, `${key} = ${value}`);
        set({ settings: { ...get().settings, [key]: value }, ...audit });
      },

      createBackup: () => {
        const user = get().getCurrentUser();
        if (!user) return;
        const snapshot = getPersistedSlice(get());
        const id = get().nextIds.backup;
        const filename = `backup_${Date.now()}.json`;
        const storageKey = `${STORAGE_KEY}-backup-${id}`;
        localStorage.setItem(storageKey, JSON.stringify(snapshot));
        const backupAudit = logAudit(get(), user.id, 'create_backup', 'backup', id, filename);
        set({
          backupLogs: [...get().backupLogs, { id, filename, sizeBytes: JSON.stringify(snapshot).length, createdBy: user.id, status: 'success', createdAt: now() }],
          ...backupAudit,
          nextIds: { ...backupAudit.nextIds, backup: id + 1 },
        });
      },

      restoreBackup: (backupId) => {
        const user = get().getCurrentUser();
        if (!user) return { ok: false, message: 'Not authenticated.' };
        const log = get().backupLogs.find((b) => b.id === backupId);
        if (!log) return { ok: false, message: 'Backup record not found.' };
        const storageKey = `${STORAGE_KEY}-backup-${backupId}`;
        const raw = localStorage.getItem(storageKey);
        if (!raw) return { ok: false, message: 'Backup file missing from localStorage.' };
        try {
          const parsed = JSON.parse(raw) as PersistedState;
          const session = get().currentUserId;
          const audit = logAudit(get(), user.id, 'restore_backup', 'backup', backupId, log.filename);
          set({ ...parsed, currentUserId: session, ...audit });
          return { ok: true, message: 'Backup restored successfully.' };
        } catch {
          return { ok: false, message: 'Invalid backup data.' };
        }
      },

      resetStore: () => {
        const session = get().currentUserId;
        set({ ...initialState, currentUserId: session });
      },

      approveMovement: (movementId, decision) => {
        const user = get().getCurrentUser();
        const mov = get().stockMovements.find((m) => m.id === movementId);
        if (!user || !mov || mov.status !== 'pending') return;
        let inventory = get().inventory;
        let movements = get().stockMovements.map((m) => {
          if (m.id !== movementId) return m;
          if (decision === 'approve') {
            if (mov.movementType === 'transfer' && mov.fromLocationId && mov.toLocationId) {
              inventory = updateInventory({ ...get(), inventory }, mov.productId, -mov.quantity, mov.fromLocationId);
              inventory = updateInventory({ ...get(), inventory }, mov.productId, mov.quantity, mov.toLocationId);
            }
            return { ...m, status: 'completed' as const, approvedBy: user.id, completedAt: now() };
          }
          return { ...m, status: 'rejected' as const, approvedBy: user.id };
        });
        const notif = notifyUser(get(), mov.requestedBy, decision === 'approve' ? 'Movement Approved' : 'Movement Rejected', `Your stock movement has been ${decision === 'approve' ? 'approved' : 'rejected'}.`, '/internal-users/storekeeper/movements');
        const audit = logAudit(get(), user.id, `${decision}_movement`, 'stock_movement', movementId);
        set({ stockMovements: movements, inventory, ...notif, ...audit });
      },

      approvePR: (prId, decision) => {
        const user = get().getCurrentUser();
        const pr = get().purchaseRequests.find((p) => p.id === prId);
        if (!user || !pr) return;
        const status = decision === 'approve' ? 'approved' : 'rejected';
        const notif = notifyUser(get(), pr.requestedBy, `PR ${status}`, `Purchase request ${pr.requestNumber} has been ${status}.`, '/internal-users/procurement-officer/purchase-requests');
        const audit = logAudit(get(), user.id, `${decision}_pr`, 'purchase_request', prId);
        set({
          purchaseRequests: get().purchaseRequests.map((p) => p.id === prId ? { ...p, status, approvedBy: user.id } : p),
          ...notif, ...audit,
        });
      },

      assignTask: (task) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const id = get().nextIds.task;
        const notif = notifyUser(get(), task.assignedTo, 'New Task Assigned', task.title, '/internal-users/storekeeper/dashboard');
        const audit = logAudit(get(), user.id, 'assign_task', 'task', id);
        set({
          tasks: [...get().tasks, { ...task, id, assignedBy: user.id, status: 'pending', relatedOrderId: null, createdAt: now(), completedAt: null }],
          ...notif,
          ...audit,
          nextIds: { ...audit.nextIds, ...notif.nextIds, task: id + 1 },
        });
      },

      adjustStock: (productId, newQuantity, reason) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const oldQty = getProductStock(get(), productId);
        const diff = newQuantity - oldQty;
        const id = get().nextIds.adjustment;
        let notif = get();
        for (const u of get().users.filter((u) => u.role === 'auditor')) {
          notif = { ...notif, ...notifyUser(notif, u.id, 'Stock Adjustment', `Product #${productId} adjusted from ${oldQty} to ${newQuantity}`, '/internal-users/auditor/transactions') };
        }
        const audit = logAudit(get(), user.id, 'adjust_stock', 'product', productId, `${oldQty} → ${newQuantity}: ${reason}`);
        set({
          inventory: updateInventory(get(), productId, diff),
          stockAdjustments: [...get().stockAdjustments, { id, productId, oldQuantity: oldQty, newQuantity, reason, adjustedBy: user.id, auditStatus: 'pending', createdAt: now() }],
          notifications: notif.notifications,
          ...audit,
          nextIds: { ...audit.nextIds, ...notif.nextIds, adjustment: id + 1 },
        });
      },

      startAudit: (counts) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const auditId = get().nextIds.audit;
        const auditNumber = generateDocNumber('AUD');
        const items = get().products.map((p, idx) => {
          const systemQty = getProductStock(get(), p.id);
          const countedQty = counts[p.id] ?? systemQty;
          return { id: get().nextIds.auditItem + idx, auditId, productId: p.id, systemQty, countedQty, variance: countedQty - systemQty };
        });
        const audit = logAudit(get(), user.id, 'start_audit', 'stock_audit', auditId);
        set({
          stockAudits: [...get().stockAudits, { id: auditId, auditNumber, conductedBy: user.id, status: 'in_progress', notes: '', startedAt: now(), completedAt: null }],
          stockAuditItems: [...get().stockAuditItems, ...items],
          ...audit,
          nextIds: { ...audit.nextIds, audit: auditId + 1, auditItem: get().nextIds.auditItem + items.length },
        });
      },

      completeAudit: (auditId) => {
        const user = get().getCurrentUser();
        if (!user) return;
        let notif = get();
        notif = { ...notif, ...notifyRole(notif, 'auditor', 'Audit Completed', 'A stock audit has been completed.', '/internal-users/auditor/audit-trail') };
        const audit = logAudit(get(), user.id, 'complete_audit', 'stock_audit', auditId);
        set({
          stockAudits: get().stockAudits.map((a) => a.id === auditId ? { ...a, status: 'completed', completedAt: now() } : a),
          notifications: notif.notifications,
          ...audit,
          nextIds: { ...audit.nextIds, ...notif.nextIds },
        });
      },

      createReceiving: (data) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const recvId = get().nextIds.receiving;
        const receiptNumber = generateDocNumber('RCV');
        let riId = get().nextIds.ri;
        let damagedId = get().nextIds.damaged;
        const receivingItems = data.items.map((item) => {
          const row = { id: riId++, receivingId: recvId, ...item, locationId: null };
          return row;
        });
        const damaged = data.items.flatMap((item) => {
          if (item.damagedQty <= 0) return [];
          return [{ id: damagedId++, receivingId: recvId, productId: item.productId, quantity: item.damagedQty, reason: 'Damaged on receipt', reportedBy: user.id, status: 'reported' as const, createdAt: now() }];
        });
        const notif = notifyRole(get(), 'inventory_controller', 'New Shipment Received', `Receipt ${receiptNumber} needs verification.`, '/internal-users/receiving-clerk/verify');
        const audit = logAudit(get(), user.id, 'create_receiving', 'receiving', recvId);
        set({
          receivingRecords: [...get().receivingRecords, { id: recvId, receiptNumber, poId: data.poId ?? null, receivedBy: user.id, supplierId: data.supplierId, status: 'pending', notes: data.notes, receivedAt: now() }],
          receivingItems: [...get().receivingItems, ...receivingItems],
          damagedGoods: [...get().damagedGoods, ...damaged],
          ...notif,
          ...audit,
          nextIds: { ...audit.nextIds, ...notif.nextIds, receiving: recvId + 1, ri: riId, damaged: damagedId },
        });
      },

      verifyReceiving: (receivingId) => {
        const user = get().getCurrentUser();
        if (!user) return;
        let inventory = get().inventory;
        for (const item of get().receivingItems.filter((i) => i.receivingId === receivingId)) {
          const goodQty = item.receivedQty - item.damagedQty;
          if (goodQty > 0) {
            const locId = item.locationId
              ?? get().inventory.find((i) => i.productId === item.productId)?.locationId
              ?? get().locations.find((l) => l.status === 'available')?.id
              ?? null;
            inventory = updateInventory({ ...get(), inventory }, item.productId, goodQty, locId);
          }
        }
        const notif = notifyRole(get(), 'warehouse_manager', 'Receipt Verified', 'Incoming shipment verified and stock updated.', '/internal-users/warehouse-manager/operations');
        const audit = logAudit(get(), user.id, 'verify_receiving', 'receiving', receivingId);
        set({
          receivingRecords: get().receivingRecords.map((r) => r.id === receivingId ? { ...r, status: 'completed' } : r),
          inventory,
          ...notif, ...audit,
        });
      },

      createMovement: (data) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const id = get().nextIds.movement;
        const movementNumber = generateDocNumber('MOV');
        const notif = notifyRole(get(), 'warehouse_manager', 'Movement Pending Approval', `Movement ${movementNumber} requires approval.`, '/internal-users/warehouse-manager/approvals');
        const audit = logAudit(get(), user.id, 'create_movement', 'stock_movement', id);
        set({
          stockMovements: [...get().stockMovements, { id, movementNumber, ...data, status: 'pending', requestedBy: user.id, approvedBy: null, createdAt: now(), completedAt: null }],
          ...notif,
          ...audit,
          nextIds: { ...audit.nextIds, ...notif.nextIds, movement: id + 1 },
        });
      },

      updateTask: (taskId, status) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const audit = logAudit(get(), user.id, 'update_task', 'task', taskId, `Status: ${status}`);
        set({
          tasks: get().tasks.map((t) => t.id === taskId && t.assignedTo === user.id ? { ...t, status, completedAt: status === 'completed' ? now() : null } : t),
          ...audit,
        });
      },

      pickOrder: (orderId) => {
        const user = get().getCurrentUser();
        if (!user) return;
        let inventory = get().inventory;
        const items = get().orderItems.filter((i) => i.orderId === orderId);
        for (const item of items) {
          inventory = updateInventory({ ...get(), inventory }, item.productId, -item.quantity);
        }
        const notif = notifyRole(get(), 'shipping_clerk', 'Order Ready for Packing', `Order #${orderId} picked and ready.`, '/internal-users/shipping-clerk/orders');
        const audit = logAudit(get(), user.id, 'pick_order', 'order', orderId);
        set({
          orders: get().orders.map((o) => o.id === orderId ? { ...o, status: 'packing' } : o),
          orderItems: get().orderItems.map((i) => i.orderId === orderId ? { ...i, pickedQty: i.quantity } : i),
          inventory,
          ...notif, ...audit,
        });
      },

      markPacked: (orderId) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const notif = notifyRole(get(), 'shipping_clerk', 'Order Ready to Ship', 'Order packed and ready for dispatch.', '/internal-users/shipping-clerk/prepare-shipment');
        const audit = logAudit(get(), user.id, 'pack_order', 'order', orderId);
        set({
          orders: get().orders.map((o) => o.id === orderId ? { ...o, status: 'ready' } : o),
          ...notif, ...audit,
        });
      },

      createShipment: (orderId, carrier, trackingNumber) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const id = get().nextIds.shipment;
        const shipmentNumber = generateDocNumber('SHP');
        const order = get().orders.find((o) => o.id === orderId);
        let notif = get();
        if (order?.customerId) {
          notif = { ...notif, ...notifyUser(notif, order.customerId, 'Order Shipped!', `Your order has been shipped. Tracking: ${trackingNumber}`, '/external-users/customer/tracking') };
        }
        const audit = logAudit(get(), user.id, 'create_shipment', 'shipment', id);
        set({
          shipments: [...get().shipments, { id, shipmentNumber, orderId, processedBy: user.id, carrier, trackingNumber, status: 'dispatched', shippedAt: now(), deliveredAt: null, createdAt: now() }],
          orders: get().orders.map((o) => o.id === orderId ? { ...o, status: 'shipped' } : o),
          notifications: notif.notifications,
          ...audit,
          nextIds: { ...audit.nextIds, ...notif.nextIds, shipment: id + 1 },
        });
      },

      updateShipmentStatus: (shipmentId, status) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const shp = get().shipments.find((s) => s.id === shipmentId);
        const audit = logAudit(get(), user.id, 'update_shipment', 'shipment', shipmentId, `Status: ${status}`);
        set({
          shipments: get().shipments.map((s) => s.id === shipmentId ? { ...s, status, deliveredAt: status === 'delivered' ? now() : s.deliveredAt } : s),
          orders: status === 'delivered' && shp ? get().orders.map((o) => o.id === shp.orderId ? { ...o, status: 'delivered' } : o) : get().orders,
          ...audit,
        });
      },

      createPR: (productId, quantity, reason) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const id = get().nextIds.pr;
        const requestNumber = generateDocNumber('PR');
        const notif = notifyRole(get(), 'warehouse_manager', 'New Purchase Request', `PR ${requestNumber} awaiting approval.`, '/internal-users/warehouse-manager/approvals');
        const audit = logAudit(get(), user.id, 'create_pr', 'purchase_request', id);
        set({
          purchaseRequests: [...get().purchaseRequests, { id, requestNumber, requestedBy: user.id, productId, quantity, reason, status: 'pending', approvedBy: null, createdAt: now() }],
          ...notif,
          ...audit,
          nextIds: { ...audit.nextIds, ...notif.nextIds, pr: id + 1 },
        });
      },

      createPO: (data) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const id = get().nextIds.po;
        const poiId = get().nextIds.poi;
        const poNumber = generateDocNumber('PO');
        const supplier = get().suppliers.find((s) => s.id === data.supplierId);
        let notif = get();
        if (supplier?.userId) {
          notif = { ...notif, ...notifyUser(notif, supplier.userId, 'New Purchase Order', `PO ${poNumber} received.`, '/external-users/supplier/purchase-orders') };
        }
        const audit = logAudit(get(), user.id, 'create_po', 'purchase_order', id);
        set({
          purchaseOrders: [...get().purchaseOrders, { id, poNumber, supplierId: data.supplierId, requestId: null, createdBy: user.id, totalAmount: data.quantity * data.unitPrice, status: 'sent', expectedDelivery: data.expectedDelivery, confirmedAt: null, createdAt: now() }],
          purchaseOrderItems: [...get().purchaseOrderItems, { id: poiId, poId: id, productId: data.productId, quantity: data.quantity, unitPrice: data.unitPrice, receivedQty: 0 }],
          notifications: notif.notifications,
          ...audit,
          nextIds: { ...audit.nextIds, ...notif.nextIds, po: id + 1, poi: poiId + 1 },
        });
      },

      confirmPO: (poId) => {
        const user = get().getCurrentUser();
        if (!user) return;
        let notif = get();
        notif = { ...notif, ...notifyRole(notif, 'receiving_clerk', 'PO Confirmed by Supplier', 'Supplier confirmed delivery schedule.', '/internal-users/receiving-clerk/shipments-in') };
        notif = { ...notif, ...notifyRole(notif, 'procurement_officer', 'PO Confirmed', 'Supplier confirmed the purchase order.', '/internal-users/procurement-officer/purchase-orders') };
        const audit = logAudit(get(), user.id, 'confirm_po', 'purchase_order', poId);
        set({
          purchaseOrders: get().purchaseOrders.map((p) => p.id === poId ? { ...p, status: 'confirmed', confirmedAt: now() } : p),
          notifications: notif.notifications,
          ...audit,
          nextIds: { ...audit.nextIds, ...notif.nextIds },
        });
      },

      submitInvoice: (poId, invoiceNumber, amount) => {
        const user = get().getCurrentUser();
        const sup = getSupplierByUserId(get(), user?.id ?? 0);
        if (!user || !sup) return;
        const id = get().nextIds.invoice;
        const notif = notifyRole(get(), 'procurement_officer', 'Invoice Submitted', 'Supplier submitted a new invoice.', '/internal-users/procurement-officer/purchase-orders');
        const audit = logAudit(get(), user.id, 'submit_invoice', 'invoice', id);
        set({
          supplierInvoices: [...get().supplierInvoices, { id, invoiceNumber, poId, supplierId: sup.id, amount, status: 'submitted', submittedAt: now() }],
          ...notif,
          ...audit,
          nextIds: { ...audit.nextIds, ...notif.nextIds, invoice: id + 1 },
        });
      },

      createOrder: (productId, quantity, shippingAddress) => {
        const user = get().getCurrentUser();
        if (!user) return;
        const product = get().products.find((p) => p.id === productId);
        if (!product) return;
        const id = get().nextIds.order;
        const oiId = get().nextIds.orderItem;
        const orderNumber = generateDocNumber('ORD');
        let notif = get();
        notif = { ...notif, ...notifyRole(notif, 'warehouse_manager', 'New Customer Order', `Order ${orderNumber} received.`, '/internal-users/warehouse-manager/operations') };
        notif = { ...notif, ...notifyRole(notif, 'storekeeper', 'New Order to Pick', `Order ${orderNumber} needs picking.`, '/internal-users/storekeeper/picking') };
        const audit = logAudit(get(), user.id, 'create_order', 'order', id);
        set({
          orders: [...get().orders, { id, orderNumber, customerId: user.id, createdBy: user.id, status: 'pending', totalAmount: quantity * product.unitPrice, shippingAddress, createdAt: now() }],
          orderItems: [...get().orderItems, { id: oiId, orderId: id, productId, quantity, pickedQty: 0, packedQty: 0 }],
          notifications: notif.notifications,
          ...audit,
          nextIds: { ...audit.nextIds, ...notif.nextIds, order: id + 1, orderItem: oiId + 1 },
        });
      },
    }),
    {
      name: STORAGE_KEY,
      version: 2,
      partialize: (state) => getPersistedSlice(state),
      merge: (persisted, current) => ({ ...current, ...(persisted as PersistedState) }),
      migrate: (persistedState, version) => {
        if (version < 2) {
          const saved = persistedState as PersistedState | undefined;
          return { ...initialState, currentUserId: saved?.currentUserId ?? null };
        }
        return persistedState as PersistedState;
      },
    }
  )
);
