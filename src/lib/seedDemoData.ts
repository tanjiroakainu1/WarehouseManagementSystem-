import type {
  WmsState, PurchaseRequest, PurchaseOrder, PurchaseOrderItem,
  ReceivingRecord, ReceivingItem, DamagedGood, StockMovement,
  StockAdjustment, StockAudit, StockAuditItem, Task, Order, OrderItem,
  Shipment, SupplierInvoice, AuditLog, Notification, BackupLog,
} from '@/types';

const d = (day: number, hour = 10) =>
  new Date(2026, 0, day, hour, 0, 0).toISOString();

/** Interconnected transactional demo data — every record links across roles */
export function getDemoTransactionalData(): Pick<
  WmsState,
  | 'purchaseRequests' | 'purchaseOrders' | 'purchaseOrderItems'
  | 'receivingRecords' | 'receivingItems' | 'damagedGoods'
  | 'stockMovements' | 'stockAdjustments' | 'stockAudits' | 'stockAuditItems'
  | 'tasks' | 'orders' | 'orderItems' | 'shipments'
  | 'supplierInvoices' | 'auditLogs' | 'notifications' | 'backupLogs'
> {
  const purchaseRequests: PurchaseRequest[] = [
    { id: 1, requestNumber: 'PR-20260105-A1B2C3', requestedBy: 7, productId: 3, quantity: 200, reason: 'Safety Gloves below reorder level (8/100)', status: 'approved', approvedBy: 2, createdAt: d(5) },
    { id: 2, requestNumber: 'PR-20260110-D4E5F6', requestedBy: 7, productId: 5, quantity: 50, reason: 'LED Work Light stock critically low', status: 'approved', approvedBy: 2, createdAt: d(10) },
    { id: 3, requestNumber: 'PR-20260120-G7H8I9', requestedBy: 7, productId: 2, quantity: 500, reason: 'Bulk restock ahead of Q2 demand', status: 'pending', approvedBy: null, createdAt: d(20) },
    { id: 4, requestNumber: 'PR-20260125-J1K2L3', requestedBy: 7, productId: 1, quantity: 100, reason: 'Widget A production spike', status: 'rejected', approvedBy: 2, createdAt: d(25) },
  ];

  const purchaseOrders: PurchaseOrder[] = [
    { id: 1, poNumber: 'PO-20260106-M1N2O3', supplierId: 1, requestId: 1, createdBy: 7, totalAmount: 1798, status: 'sent', expectedDelivery: '2026-02-15', confirmedAt: null, createdAt: d(6) },
    { id: 2, poNumber: 'PO-20260111-P4Q5R6', supplierId: 1, requestId: 2, createdBy: 7, totalAmount: 1750, status: 'confirmed', expectedDelivery: '2026-02-10', confirmedAt: d(12), createdAt: d(11) },
    { id: 3, poNumber: 'PO-20260115-S7T8U9', supplierId: 1, requestId: null, createdBy: 7, totalAmount: 4599, status: 'received', expectedDelivery: '2026-01-25', confirmedAt: d(16), createdAt: d(15) },
  ];

  const purchaseOrderItems: PurchaseOrderItem[] = [
    { id: 1, poId: 1, productId: 3, quantity: 200, unitPrice: 8.99, receivedQty: 0 },
    { id: 2, poId: 2, productId: 5, quantity: 50, unitPrice: 35, receivedQty: 0 },
    { id: 3, poId: 3, productId: 1, quantity: 100, unitPrice: 45.99, receivedQty: 100 },
  ];

  const receivingRecords: ReceivingRecord[] = [
    { id: 1, receiptNumber: 'RCV-20260126-V1W2X3', poId: 3, receivedBy: 4, supplierId: 1, status: 'completed', notes: 'Full delivery — 100 Widget A units', receivedAt: d(26) },
    { id: 2, receiptNumber: 'RCV-20260128-Y4Z5A6', poId: null, receivedBy: 4, supplierId: 1, status: 'pending', notes: 'Walk-in delivery — bolt set replenishment', receivedAt: d(28) },
    { id: 3, receiptNumber: 'RCV-20260130-B7C8D9', poId: 2, receivedBy: 4, supplierId: 1, status: 'verified', notes: 'Awaiting inventory controller sign-off', receivedAt: d(30) },
  ];

  const receivingItems: ReceivingItem[] = [
    { id: 1, receivingId: 1, productId: 1, expectedQty: 100, receivedQty: 100, damagedQty: 0, locationId: 1 },
    { id: 2, receivingId: 2, productId: 2, expectedQty: 50, receivedQty: 48, damagedQty: 2, locationId: 2 },
    { id: 3, receivingId: 3, productId: 5, expectedQty: 50, receivedQty: 50, damagedQty: 0, locationId: 5 },
  ];

  const damagedGoods: DamagedGood[] = [
    { id: 1, receivingId: 2, productId: 2, quantity: 2, reason: 'Crushed packaging on receipt', reportedBy: 4, status: 'reported', createdAt: d(28) },
  ];

  const stockMovements: StockMovement[] = [
    { id: 1, movementNumber: 'MOV-20260108-E1F2G3', productId: 1, fromLocationId: 1, toLocationId: 2, quantity: 10, movementType: 'transfer', status: 'pending', requestedBy: 5, approvedBy: null, notes: 'Rebalance Widget A across zones', createdAt: d(8), completedAt: null },
    { id: 2, movementNumber: 'MOV-20260112-H4I5J6', productId: 4, fromLocationId: 4, toLocationId: 5, quantity: 15, movementType: 'transfer', status: 'completed', requestedBy: 5, approvedBy: 2, notes: 'Consolidate wrap rolls', createdAt: d(12), completedAt: d(12, 14) },
    { id: 3, movementNumber: 'MOV-20260118-K7L8M9', productId: 2, fromLocationId: 2, toLocationId: 3, quantity: 30, movementType: 'transfer', status: 'rejected', requestedBy: 5, approvedBy: 2, notes: 'Insufficient stock at source', createdAt: d(18), completedAt: null },
  ];

  const stockAdjustments: StockAdjustment[] = [
    { id: 1, productId: 3, oldQuantity: 8, newQuantity: 10, reason: 'Found 2 units during cycle count', adjustedBy: 3, auditStatus: 'pending', createdAt: d(14) },
    { id: 2, productId: 5, oldQuantity: 12, newQuantity: 11, reason: 'Sample unit removed for QA testing', adjustedBy: 3, auditStatus: 'reviewed', createdAt: d(22) },
  ];

  const stockAudits: StockAudit[] = [
    { id: 1, auditNumber: 'AUD-20260107-N1O2P3', conductedBy: 3, status: 'completed', notes: 'Monthly cycle count — January', startedAt: d(7), completedAt: d(7, 16) },
    { id: 2, auditNumber: 'AUD-20260129-Q4R5S6', conductedBy: 3, status: 'in_progress', notes: 'End-of-month audit in progress', startedAt: d(29), completedAt: null },
  ];

  const stockAuditItems: StockAuditItem[] = [
    { id: 1, auditId: 1, productId: 1, systemQty: 45, countedQty: 45, variance: 0 },
    { id: 2, auditId: 1, productId: 2, systemQty: 120, countedQty: 118, variance: -2 },
    { id: 3, auditId: 1, productId: 3, systemQty: 8, countedQty: 8, variance: 0 },
    { id: 4, auditId: 2, productId: 4, systemQty: 55, countedQty: 55, variance: 0 },
    { id: 5, auditId: 2, productId: 5, systemQty: 12, countedQty: 11, variance: -1 },
  ];

  const tasks: Task[] = [
    { id: 1, title: 'Pick Order ORD-20260127-T1U2V3', description: 'Pick 5× Industrial Widget A for customer order', assignedTo: 5, assignedBy: 2, taskType: 'pick', priority: 'high', status: 'in_progress', relatedOrderId: 1, dueDate: '2026-01-28', createdAt: d(27), completedAt: null },
    { id: 2, title: 'Store incoming bolt shipment', description: 'Put away 48 bolt sets to A-01-02-01', assignedTo: 5, assignedBy: 2, taskType: 'store', priority: 'medium', status: 'pending', relatedOrderId: null, dueDate: '2026-01-31', createdAt: d(28), completedAt: null },
    { id: 3, title: 'Transfer wrap rolls to Zone B', description: 'Move 15 pallet wrap rolls per approved movement', assignedTo: 5, assignedBy: 2, taskType: 'transfer', priority: 'low', status: 'completed', relatedOrderId: null, dueDate: '2026-01-13', createdAt: d(12), completedAt: d(13) },
  ];

  const orders: Order[] = [
    { id: 1, orderNumber: 'ORD-20260127-T1U2V3', customerId: 10, createdBy: 10, status: 'picking', totalAmount: 229.95, shippingAddress: '789 Retail Park, Suite 12, Metro City', createdAt: d(27) },
    { id: 2, orderNumber: 'ORD-20260128-W4X5Y6', customerId: 10, createdBy: 10, status: 'packing', totalAmount: 125, shippingAddress: '789 Retail Park, Suite 12, Metro City', createdAt: d(28) },
    { id: 3, orderNumber: 'ORD-20260129-Z7A8B9', customerId: 10, createdBy: 10, status: 'ready', totalAmount: 89.9, shippingAddress: '456 Oak Street, Metro City', createdAt: d(29) },
    { id: 4, orderNumber: 'ORD-20260120-C1D2E3', customerId: 10, createdBy: 10, status: 'shipped', totalAmount: 175, shippingAddress: '123 Main Blvd, Metro City', createdAt: d(20) },
    { id: 5, orderNumber: 'ORD-20260110-F4G5H6', customerId: 10, createdBy: 10, status: 'delivered', totalAmount: 459.9, shippingAddress: '321 Commerce Way, Metro City', createdAt: d(10) },
  ];

  const orderItems: OrderItem[] = [
    { id: 1, orderId: 1, productId: 1, quantity: 5, pickedQty: 5, packedQty: 0 },
    { id: 2, orderId: 2, productId: 2, quantity: 10, pickedQty: 10, packedQty: 0 },
    { id: 3, orderId: 3, productId: 3, quantity: 10, pickedQty: 10, packedQty: 10 },
    { id: 4, orderId: 4, productId: 5, quantity: 5, pickedQty: 5, packedQty: 5 },
    { id: 5, orderId: 5, productId: 1, quantity: 10, pickedQty: 10, packedQty: 10 },
  ];

  const shipments: Shipment[] = [
    { id: 1, shipmentNumber: 'SHP-20260121-I7J8K9', orderId: 4, processedBy: 6, carrier: 'FedEx', trackingNumber: 'FX7829104562', status: 'in_transit', shippedAt: d(21), deliveredAt: null, createdAt: d(21) },
    { id: 2, shipmentNumber: 'SHP-20260111-L1M2N3', orderId: 5, processedBy: 6, carrier: 'DHL', trackingNumber: 'DHL3344556677', status: 'delivered', shippedAt: d(11), deliveredAt: d(14), createdAt: d(11) },
  ];

  const supplierInvoices: SupplierInvoice[] = [
    { id: 1, invoiceNumber: 'INV-GSC-2026-0042', poId: 2, supplierId: 1, amount: 1750, status: 'submitted', submittedAt: d(13) },
    { id: 2, invoiceNumber: 'INV-GSC-2026-0038', poId: 3, supplierId: 1, amount: 4599, status: 'paid', submittedAt: d(27) },
  ];

  const auditLogs: AuditLog[] = [
    { id: 1, userId: 7, action: 'create_pr', entityType: 'purchase_request', entityId: 1, details: 'PR for Safety Gloves replenishment', createdAt: d(5) },
    { id: 2, userId: 2, action: 'approve_pr', entityType: 'purchase_request', entityId: 1, details: 'Approved PR-20260105', createdAt: d(5, 14) },
    { id: 3, userId: 7, action: 'create_po', entityType: 'purchase_order', entityId: 1, details: 'PO sent to Global Supplies Co', createdAt: d(6) },
    { id: 4, userId: 9, action: 'confirm_po', entityType: 'purchase_order', entityId: 2, details: 'Confirmed PO-20260111', createdAt: d(12) },
    { id: 5, userId: 4, action: 'create_receiving', entityType: 'receiving', entityId: 1, details: 'Received 100 Widget A units', createdAt: d(26) },
    { id: 6, userId: 4, action: 'verify_receiving', entityType: 'receiving', entityId: 1, details: 'Receipt verified — stock updated', createdAt: d(26, 15) },
    { id: 7, userId: 3, action: 'adjust_stock', entityType: 'product', entityId: 3, details: '8 → 10: cycle count correction', createdAt: d(14) },
    { id: 8, userId: 10, action: 'create_order', entityType: 'order', entityId: 1, details: 'Customer order ORD-20260127', createdAt: d(27) },
    { id: 9, userId: 5, action: 'pick_order', entityType: 'order', entityId: 1, details: 'Picked 5 units Widget A', createdAt: d(27, 11) },
    { id: 10, userId: 6, action: 'create_shipment', entityType: 'shipment', entityId: 1, details: 'Dispatched via FedEx', createdAt: d(21) },
    { id: 11, userId: 2, action: 'assign_task', entityType: 'task', entityId: 1, details: 'Assigned pick task to Tom Storekeeper', createdAt: d(27) },
    { id: 12, userId: 1, action: 'create_backup', entityType: 'backup', entityId: 1, details: 'Initial system backup', createdAt: d(1) },
  ];

  const notifications: Notification[] = [
    { id: 1, userId: 2, title: 'New Purchase Request', message: 'PR-20260105-A1B2C3 awaiting approval', link: '/internal-users/warehouse-manager/approvals', isRead: false, createdAt: d(5) },
    { id: 2, userId: 2, title: 'Movement Pending Approval', message: 'MOV-20260108-E1F2G3 requires approval', link: '/internal-users/warehouse-manager/approvals', isRead: false, createdAt: d(8) },
    { id: 3, userId: 7, title: 'PR Approved', message: 'Purchase request PR-20260105-A1B2C3 has been approved', link: '/internal-users/procurement-officer/purchase-requests', isRead: true, createdAt: d(5, 14) },
    { id: 4, userId: 9, title: 'New Purchase Order', message: 'PO-20260106-M1N2O3 received', link: '/external-users/supplier/purchase-orders', isRead: false, createdAt: d(6) },
    { id: 5, userId: 9, title: 'New Purchase Order', message: 'PO-20260111-P4Q5R6 received', link: '/external-users/supplier/purchase-orders', isRead: true, createdAt: d(11) },
    { id: 6, userId: 4, title: 'PO Confirmed by Supplier', message: 'Supplier confirmed delivery for PO-20260111', link: '/internal-users/receiving-clerk/shipments-in', isRead: false, createdAt: d(12) },
    { id: 7, userId: 3, title: 'New Shipment Received', message: 'Receipt RCV-20260128-Y4Z5A6 needs verification', link: '/internal-users/receiving-clerk/verify', isRead: false, createdAt: d(28) },
    { id: 8, userId: 8, title: 'Stock Adjustment', message: 'Product #3 adjusted from 8 to 10', link: '/internal-users/auditor/transactions', isRead: false, createdAt: d(14) },
    { id: 9, userId: 5, title: 'New Order to Pick', message: 'Order ORD-20260127-T1U2V3 needs picking', link: '/internal-users/storekeeper/picking', isRead: false, createdAt: d(27) },
    { id: 10, userId: 5, title: 'New Task Assigned', message: 'Pick Order ORD-20260127-T1U2V3', link: '/internal-users/storekeeper/dashboard', isRead: false, createdAt: d(27) },
    { id: 11, userId: 6, title: 'Order Ready for Packing', message: 'Order #2 picked and ready', link: '/internal-users/shipping-clerk/orders', isRead: false, createdAt: d(28) },
    { id: 12, userId: 6, title: 'Order Ready to Ship', message: 'Order ORD-20260129-Z7A8B9 packed and ready', link: '/internal-users/shipping-clerk/prepare-shipment', isRead: false, createdAt: d(29) },
    { id: 13, userId: 10, title: 'Order Shipped!', message: 'Your order shipped. Tracking: FX7829104562', link: '/external-users/customer/tracking', isRead: false, createdAt: d(21) },
    { id: 14, userId: 7, title: 'Invoice Submitted', message: 'Supplier submitted INV-GSC-2026-0042', link: '/internal-users/procurement-officer/purchase-orders', isRead: false, createdAt: d(13) },
    { id: 15, userId: 2, title: 'New Customer Order', message: 'Order ORD-20260127-T1U2V3 received', link: '/internal-users/warehouse-manager/operations', isRead: true, createdAt: d(27) },
  ];

  const backupLogs: BackupLog[] = [
    { id: 1, filename: 'backup_1735689600000.json', sizeBytes: 24500, createdBy: 1, status: 'success', createdAt: d(1) },
  ];

  return {
    purchaseRequests,
    purchaseOrders,
    purchaseOrderItems,
    receivingRecords,
    receivingItems,
    damagedGoods,
    stockMovements,
    stockAdjustments,
    stockAudits,
    stockAuditItems,
    tasks,
    orders,
    orderItems,
    shipments,
    supplierInvoices,
    auditLogs,
    notifications,
    backupLogs,
  };
}

export const demoNextIds = {
  user: 11,
  supplier: 3,
  product: 6,
  location: 6,
  inventory: 6,
  pr: 5,
  po: 4,
  poi: 4,
  receiving: 4,
  ri: 4,
  damaged: 2,
  movement: 4,
  adjustment: 3,
  audit: 3,
  auditItem: 6,
  task: 4,
  order: 6,
  orderItem: 6,
  shipment: 3,
  invoice: 3,
  auditLog: 13,
  notification: 16,
  backup: 2,
};

export function getDemoInventory() {
  return [
    { id: 1, productId: 1, locationId: 1, quantity: 145 },
    { id: 2, productId: 2, locationId: 2, quantity: 120 },
    { id: 3, productId: 3, locationId: 3, quantity: 10 },
    { id: 4, productId: 4, locationId: 4, quantity: 55 },
    { id: 5, productId: 5, locationId: 5, quantity: 12 },
  ];
}
