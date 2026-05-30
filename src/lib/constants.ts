import type { Role, NavItem } from '@/types';

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: 'Super Admin',
  warehouse_manager: 'Warehouse Manager',
  inventory_controller: 'Inventory Controller',
  receiving_clerk: 'Receiving Clerk',
  storekeeper: 'Storekeeper / Warehouse Staff',
  shipping_clerk: 'Shipping Clerk',
  procurement_officer: 'Procurement Officer',
  auditor: 'Auditor',
  supplier: 'Supplier',
  customer: 'Customer',
};

export const ROLE_HOME: Record<Role, string> = {
  super_admin: '/internal-users/super-admin/dashboard',
  warehouse_manager: '/internal-users/warehouse-manager/dashboard',
  inventory_controller: '/internal-users/inventory-controller/dashboard',
  receiving_clerk: '/internal-users/receiving-clerk/dashboard',
  storekeeper: '/internal-users/storekeeper/dashboard',
  shipping_clerk: '/internal-users/shipping-clerk/dashboard',
  procurement_officer: '/internal-users/procurement-officer/dashboard',
  auditor: '/internal-users/auditor/dashboard',
  supplier: '/external-users/supplier/dashboard',
  customer: '/external-users/customer/dashboard',
};

export const ROLE_PROFILE: Record<Role, string> = {
  super_admin: '/internal-users/super-admin/profile',
  warehouse_manager: '/internal-users/warehouse-manager/profile',
  inventory_controller: '/internal-users/inventory-controller/profile',
  receiving_clerk: '/internal-users/receiving-clerk/profile',
  storekeeper: '/internal-users/storekeeper/profile',
  shipping_clerk: '/internal-users/shipping-clerk/profile',
  procurement_officer: '/internal-users/procurement-officer/profile',
  auditor: '/internal-users/auditor/profile',
  supplier: '/external-users/supplier/profile',
  customer: '/external-users/customer/profile',
};

export const INTERNAL_ROLES: Role[] = [
  'super_admin', 'warehouse_manager', 'inventory_controller', 'receiving_clerk',
  'storekeeper', 'shipping_clerk', 'procurement_officer', 'auditor',
];

export const ALL_ROLES: Role[] = [...INTERNAL_ROLES, 'supplier', 'customer'];

export const DEMO_PASSWORD = 'password';

/** Demo accounts aligned with seed data in lib/seed.ts */
export const DEMO_ACCOUNTS: { username: string; role: Role; fullName: string }[] = [
  { username: 'admin', role: 'super_admin', fullName: 'Super Administrator' },
  { username: 'manager', role: 'warehouse_manager', fullName: 'John Warehouse' },
  { username: 'inventory', role: 'inventory_controller', fullName: 'Sarah Inventory' },
  { username: 'receiver', role: 'receiving_clerk', fullName: 'Mike Receiver' },
  { username: 'storekeeper', role: 'storekeeper', fullName: 'Tom Storekeeper' },
  { username: 'shipper', role: 'shipping_clerk', fullName: 'Lisa Shipper' },
  { username: 'procurement', role: 'procurement_officer', fullName: 'Anna Procurement' },
  { username: 'auditor', role: 'auditor', fullName: 'David Auditor' },
  { username: 'supplier1', role: 'supplier', fullName: 'Global Supplies Co' },
  { username: 'customer1', role: 'customer', fullName: 'Retail Customer' },
];

export const DEMO_USERS = DEMO_ACCOUNTS.map((a) => a.username);

export const ROLE_ICONS: Record<Role, string> = {
  super_admin: '👑',
  warehouse_manager: '🏭',
  inventory_controller: '📦',
  receiving_clerk: '📥',
  storekeeper: '🏗️',
  shipping_clerk: '🚚',
  procurement_officer: '🛒',
  auditor: '🔍',
  supplier: '🤝',
  customer: '🛍️',
};

export const superAdminNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', path: '/internal-users/super-admin/dashboard', icon: '📊' },
  { key: 'users', label: 'Manage Users', path: '/internal-users/super-admin/users', icon: '👥' },
  { key: 'reports', label: 'System Reports', path: '/internal-users/super-admin/reports', icon: '📈' },
  { key: 'profile', label: 'My Profile', path: '/internal-users/super-admin/profile', icon: '👤' },
];

export const warehouseManagerNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', path: '/internal-users/warehouse-manager/dashboard', icon: '📊' },
  { key: 'operations', label: 'Operations', path: '/internal-users/warehouse-manager/operations', icon: '🏭' },
  { key: 'approvals', label: 'Approvals', path: '/internal-users/warehouse-manager/approvals', icon: '✅' },
  { key: 'inventory', label: 'Inventory Overview', path: '/internal-users/warehouse-manager/inventory-overview', icon: '📦' },
  { key: 'tasks', label: 'Assign Tasks', path: '/internal-users/warehouse-manager/tasks', icon: '📋' },
  { key: 'analytics', label: 'Analytics', path: '/internal-users/warehouse-manager/analytics', icon: '📈' },
  { key: 'reports', label: 'Reports', path: '/internal-users/warehouse-manager/reports', icon: '📑' },
  { key: 'profile', label: 'My Profile', path: '/internal-users/warehouse-manager/profile', icon: '👤' },
];

export const inventoryControllerNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', path: '/internal-users/inventory-controller/dashboard', icon: '📊' },
  { key: 'inventory', label: 'Track Stock', path: '/internal-users/inventory-controller/inventory', icon: '📦' },
  { key: 'adjustments', label: 'Adjustments', path: '/internal-users/inventory-controller/adjustments', icon: '🔧' },
  { key: 'audits', label: 'Stock Audits', path: '/internal-users/inventory-controller/audits', icon: '🔍' },
  { key: 'low-stock', label: 'Low Stock', path: '/internal-users/inventory-controller/low-stock', icon: '⚠️' },
  { key: 'reports', label: 'Reports', path: '/internal-users/inventory-controller/reports', icon: '📈' },
  { key: 'profile', label: 'My Profile', path: '/internal-users/inventory-controller/profile', icon: '👤' },
];

export const receivingClerkNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', path: '/internal-users/receiving-clerk/dashboard', icon: '📊' },
  { key: 'shipments', label: 'Incoming Shipments', path: '/internal-users/receiving-clerk/shipments-in', icon: '📥' },
  { key: 'verify', label: 'Verify Items', path: '/internal-users/receiving-clerk/verify', icon: '✅' },
  { key: 'damaged', label: 'Damaged Goods', path: '/internal-users/receiving-clerk/damaged-goods', icon: '⚠️' },
  { key: 'documents', label: 'Documents', path: '/internal-users/receiving-clerk/documents', icon: '📄' },
  { key: 'profile', label: 'My Profile', path: '/internal-users/receiving-clerk/profile', icon: '👤' },
];

export const storekeeperNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', path: '/internal-users/storekeeper/dashboard', icon: '📊' },
  { key: 'storage', label: 'Store Products', path: '/internal-users/storekeeper/storage', icon: '🏭' },
  { key: 'picking', label: 'Pick Orders', path: '/internal-users/storekeeper/picking', icon: '📋' },
  { key: 'packing', label: 'Pack Products', path: '/internal-users/storekeeper/packing', icon: '📦' },
  { key: 'transfers', label: 'Transfer Stock', path: '/internal-users/storekeeper/transfers', icon: '🔄' },
  { key: 'movements', label: 'Stock Movements', path: '/internal-users/storekeeper/movements', icon: '📝' },
  { key: 'profile', label: 'My Profile', path: '/internal-users/storekeeper/profile', icon: '👤' },
];

export const shippingClerkNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', path: '/internal-users/shipping-clerk/dashboard', icon: '📊' },
  { key: 'orders', label: 'Outgoing Orders', path: '/internal-users/shipping-clerk/orders', icon: '📤' },
  { key: 'prepare', label: 'Prepare Shipment', path: '/internal-users/shipping-clerk/prepare-shipment', icon: '🚚' },
  { key: 'documents', label: 'Shipping Docs', path: '/internal-users/shipping-clerk/documents', icon: '📄' },
  { key: 'tracking', label: 'Track Deliveries', path: '/internal-users/shipping-clerk/tracking', icon: '📍' },
  { key: 'profile', label: 'My Profile', path: '/internal-users/shipping-clerk/profile', icon: '👤' },
];

export const procurementOfficerNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', path: '/internal-users/procurement-officer/dashboard', icon: '📊' },
  { key: 'requests', label: 'Purchase Requests', path: '/internal-users/procurement-officer/purchase-requests', icon: '📝' },
  { key: 'orders', label: 'Purchase Orders', path: '/internal-users/procurement-officer/purchase-orders', icon: '🛒' },
  { key: 'suppliers', label: 'Suppliers', path: '/internal-users/procurement-officer/suppliers', icon: '🤝' },
  { key: 'replenishment', label: 'Replenishment', path: '/internal-users/procurement-officer/replenishment', icon: '🔄' },
  { key: 'profile', label: 'My Profile', path: '/internal-users/procurement-officer/profile', icon: '👤' },
];

export const auditorNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', path: '/internal-users/auditor/dashboard', icon: '📊' },
  { key: 'inventory', label: 'Inventory Records', path: '/internal-users/auditor/inventory-records', icon: '📦' },
  { key: 'transactions', label: 'Transactions', path: '/internal-users/auditor/transactions', icon: '🔄' },
  { key: 'audit-trail', label: 'Audit Trail', path: '/internal-users/auditor/audit-trail', icon: '🔍' },
  { key: 'reports', label: 'Audit Reports', path: '/internal-users/auditor/reports', icon: '📈' },
  { key: 'profile', label: 'My Profile', path: '/internal-users/auditor/profile', icon: '👤' },
];

export const supplierNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', path: '/external-users/supplier/dashboard', icon: '📊' },
  { key: 'orders', label: 'Purchase Orders', path: '/external-users/supplier/purchase-orders', icon: '🛒' },
  { key: 'deliveries', label: 'Confirm Deliveries', path: '/external-users/supplier/deliveries', icon: '🚚' },
  { key: 'schedule', label: 'Delivery Schedule', path: '/external-users/supplier/schedule', icon: '📅' },
  { key: 'invoices', label: 'Submit Invoices', path: '/external-users/supplier/invoices', icon: '💰' },
  { key: 'profile', label: 'My Profile', path: '/external-users/supplier/profile', icon: '👤' },
];

export const customerNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', path: '/external-users/customer/dashboard', icon: '📊' },
  { key: 'orders', label: 'My Orders', path: '/external-users/customer/orders', icon: '🛍️' },
  { key: 'shipments', label: 'Shipments', path: '/external-users/customer/shipments', icon: '📦' },
  { key: 'tracking', label: 'Track Delivery', path: '/external-users/customer/tracking', icon: '📍' },
  { key: 'profile', label: 'My Profile', path: '/external-users/customer/profile', icon: '👤' },
];

export const PERMISSION_MATRIX: Record<Role, string[]> = {
  super_admin: ['Full System Access', 'Manage Users & Roles', 'Configure Settings', 'All Reports', 'Backup & Restore', 'Permission Management'],
  warehouse_manager: ['Monitor Operations', 'Approve Movements', 'Approve PRs', 'Assign Tasks', 'View Analytics', 'Generate Reports'],
  inventory_controller: ['Track Stock', 'Adjust Inventory', 'Conduct Audits', 'Monitor Low Stock', 'Inventory Reports'],
  receiving_clerk: ['Record Shipments', 'Verify Items', 'Report Damaged Goods', 'Print Documents'],
  storekeeper: ['Store Products', 'Pick Orders', 'Pack Items', 'Transfer Stock', 'Update Movements'],
  shipping_clerk: ['Process Orders', 'Prepare Documents', 'Verify Packed Items', 'Track Deliveries'],
  procurement_officer: ['Create PRs', 'Manage POs', 'Manage Suppliers', 'Monitor Replenishment'],
  auditor: ['View Inventory Records', 'Review Transactions', 'Check Audit Trails', 'Generate Audit Reports'],
  supplier: ['View POs', 'Confirm Deliveries', 'Update Schedules', 'Submit Invoices'],
  customer: ['Track Orders', 'View Shipments', 'Delivery Updates'],
};

export const ROUTES = {
  home: '/',
  login: '/login',
} as const;

/** All sidebar modules per role — single source for nav + public home */
export const ROLE_NAV: Record<Role, NavItem[]> = {
  super_admin: superAdminNav,
  warehouse_manager: warehouseManagerNav,
  inventory_controller: inventoryControllerNav,
  receiving_clerk: receivingClerkNav,
  storekeeper: storekeeperNav,
  shipping_clerk: shippingClerkNav,
  procurement_officer: procurementOfficerNav,
  auditor: auditorNav,
  supplier: supplierNav,
  customer: customerNav,
};

export const ROLE_TYPE: Record<Role, 'internal' | 'external'> = {
  super_admin: 'internal',
  warehouse_manager: 'internal',
  inventory_controller: 'internal',
  receiving_clerk: 'internal',
  storekeeper: 'internal',
  shipping_clerk: 'internal',
  procurement_officer: 'internal',
  auditor: 'internal',
  supplier: 'external',
  customer: 'external',
};

export function getRoleModules(role: Role): NavItem[] {
  return ROLE_NAV[role].filter((item) => item.key !== 'profile');
}
