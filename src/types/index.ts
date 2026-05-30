export type Role =
  | 'super_admin'
  | 'warehouse_manager'
  | 'inventory_controller'
  | 'receiving_clerk'
  | 'storekeeper'
  | 'shipping_clerk'
  | 'procurement_officer'
  | 'auditor'
  | 'supplier'
  | 'customer';

export type UserStatus = 'active' | 'inactive' | 'suspended';
export type OrderStatus = 'pending' | 'picking' | 'packing' | 'ready' | 'shipped' | 'delivered' | 'cancelled';
export type POStatus = 'draft' | 'sent' | 'confirmed' | 'partial' | 'received' | 'cancelled';
export type PRStatus = 'pending' | 'approved' | 'rejected' | 'converted';
export type MovementStatus = 'pending' | 'approved' | 'completed' | 'rejected';
export type MovementType = 'in' | 'out' | 'transfer' | 'adjustment' | 'pick' | 'pack';
export type ReceivingStatus = 'pending' | 'verified' | 'completed' | 'discrepancy';
export type ShipmentStatus = 'preparing' | 'dispatched' | 'in_transit' | 'delivered' | 'returned';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type AuditStatus = 'in_progress' | 'completed' | 'discrepancy';

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  fullName: string;
  role: Role;
  status: UserStatus;
  createdAt: string;
  lastLogin: string | null;
}

export interface Supplier {
  id: number;
  userId: number | null;
  companyName: string;
  contactPerson: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  rating: number;
  status: 'active' | 'inactive';
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  description: string;
  category: string;
  unitPrice: number;
  reorderLevel: number;
  status: 'active' | 'discontinued';
}

export interface WarehouseLocation {
  id: number;
  zone: string;
  aisle: string;
  shelf: string;
  binCode: string;
  capacity: number;
  status: 'available' | 'full' | 'maintenance';
}

export interface InventoryRow {
  id: number;
  productId: number;
  locationId: number | null;
  quantity: number;
}

export interface PurchaseRequest {
  id: number;
  requestNumber: string;
  requestedBy: number;
  productId: number;
  quantity: number;
  reason: string;
  status: PRStatus;
  approvedBy: number | null;
  createdAt: string;
}

export interface PurchaseOrder {
  id: number;
  poNumber: string;
  supplierId: number;
  requestId: number | null;
  createdBy: number;
  totalAmount: number;
  status: POStatus;
  expectedDelivery: string | null;
  confirmedAt: string | null;
  createdAt: string;
}

export interface PurchaseOrderItem {
  id: number;
  poId: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  receivedQty: number;
}

export interface ReceivingRecord {
  id: number;
  receiptNumber: string;
  poId: number | null;
  receivedBy: number;
  supplierId: number | null;
  status: ReceivingStatus;
  notes: string;
  receivedAt: string;
}

export interface ReceivingItem {
  id: number;
  receivingId: number;
  productId: number;
  expectedQty: number;
  receivedQty: number;
  damagedQty: number;
  locationId: number | null;
}

export interface DamagedGood {
  id: number;
  receivingId: number | null;
  productId: number;
  quantity: number;
  reason: string;
  reportedBy: number;
  status: 'reported' | 'reviewed' | 'disposed';
  createdAt: string;
}

export interface StockMovement {
  id: number;
  movementNumber: string;
  productId: number;
  fromLocationId: number | null;
  toLocationId: number | null;
  quantity: number;
  movementType: MovementType;
  status: MovementStatus;
  requestedBy: number;
  approvedBy: number | null;
  notes: string;
  createdAt: string;
  completedAt: string | null;
}

export interface StockAdjustment {
  id: number;
  productId: number;
  oldQuantity: number;
  newQuantity: number;
  reason: string;
  adjustedBy: number;
  auditStatus: 'pending' | 'reviewed';
  createdAt: string;
}

export interface StockAudit {
  id: number;
  auditNumber: string;
  conductedBy: number;
  status: AuditStatus;
  notes: string;
  startedAt: string;
  completedAt: string | null;
}

export interface StockAuditItem {
  id: number;
  auditId: number;
  productId: number;
  systemQty: number;
  countedQty: number;
  variance: number;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  assignedTo: number;
  assignedBy: number;
  taskType: 'pick' | 'pack' | 'transfer' | 'store' | 'other';
  priority: TaskPriority;
  status: TaskStatus;
  relatedOrderId: number | null;
  dueDate: string | null;
  createdAt: string;
  completedAt: string | null;
}

export interface Order {
  id: number;
  orderNumber: string;
  customerId: number | null;
  createdBy: number | null;
  status: OrderStatus;
  totalAmount: number;
  shippingAddress: string;
  createdAt: string;
}

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  pickedQty: number;
  packedQty: number;
}

export interface Shipment {
  id: number;
  shipmentNumber: string;
  orderId: number;
  processedBy: number;
  carrier: string;
  trackingNumber: string;
  status: ShipmentStatus;
  shippedAt: string | null;
  deliveredAt: string | null;
  createdAt: string;
}

export interface SupplierInvoice {
  id: number;
  invoiceNumber: string;
  poId: number;
  supplierId: number;
  amount: number;
  status: 'submitted' | 'approved' | 'paid' | 'rejected';
  submittedAt: string;
}

export interface AuditLog {
  id: number;
  userId: number | null;
  action: string;
  entityType: string | null;
  entityId: number | null;
  details: string | null;
  createdAt: string;
}

export interface Notification {
  id: number;
  userId: number;
  title: string;
  message: string;
  link: string | null;
  isRead: boolean;
  createdAt: string;
}

export interface BackupLog {
  id: number;
  filename: string;
  sizeBytes: number;
  createdBy: number;
  status: 'success' | 'failed';
  createdAt: string;
}

export interface WarehouseSetting {
  warehouseName: string;
  warehouseAddress: string;
  lowStockAlert: string;
  autoApproveThreshold: string;
}

export interface WmsState {
  users: User[];
  suppliers: Supplier[];
  products: Product[];
  locations: WarehouseLocation[];
  inventory: InventoryRow[];
  purchaseRequests: PurchaseRequest[];
  purchaseOrders: PurchaseOrder[];
  purchaseOrderItems: PurchaseOrderItem[];
  receivingRecords: ReceivingRecord[];
  receivingItems: ReceivingItem[];
  damagedGoods: DamagedGood[];
  stockMovements: StockMovement[];
  stockAdjustments: StockAdjustment[];
  stockAudits: StockAudit[];
  stockAuditItems: StockAuditItem[];
  tasks: Task[];
  orders: Order[];
  orderItems: OrderItem[];
  shipments: Shipment[];
  supplierInvoices: SupplierInvoice[];
  auditLogs: AuditLog[];
  notifications: Notification[];
  backupLogs: BackupLog[];
  settings: WarehouseSetting;
  currentUserId: number | null;
  nextIds: Record<string, number>;
}

export interface NavItem {
  key: string;
  label: string;
  path: string;
  icon: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalStock: number;
  pendingOrders: number;
  pendingPos: number;
  pendingMovements: number;
  lowStock: number;
  activeTasks: number;
  pendingReceipts: number;
}
