import type { WmsState } from '@/types';
import { getDemoTransactionalData, demoNextIds, getDemoInventory } from '@/lib/seedDemoData';

const ts = '2026-01-01T00:00:00.000Z';
const demo = getDemoTransactionalData();

export const initialState: WmsState = {
  currentUserId: null,
  nextIds: demoNextIds,
  settings: {
    warehouseName: 'PrimeFlow Warehouse',
    warehouseAddress: '456 Logistics Blvd, Metro City',
    lowStockAlert: '10',
    autoApproveThreshold: '50',
  },
  users: [
    { id: 1, username: 'admin', email: 'admin@wms.local', password: 'password', fullName: 'Super Administrator', role: 'super_admin', status: 'active', createdAt: ts, lastLogin: null },
    { id: 2, username: 'manager', email: 'manager@wms.local', password: 'password', fullName: 'John Warehouse', role: 'warehouse_manager', status: 'active', createdAt: ts, lastLogin: null },
    { id: 3, username: 'inventory', email: 'inventory@wms.local', password: 'password', fullName: 'Sarah Inventory', role: 'inventory_controller', status: 'active', createdAt: ts, lastLogin: null },
    { id: 4, username: 'receiver', email: 'receiver@wms.local', password: 'password', fullName: 'Mike Receiver', role: 'receiving_clerk', status: 'active', createdAt: ts, lastLogin: null },
    { id: 5, username: 'storekeeper', email: 'store@wms.local', password: 'password', fullName: 'Tom Storekeeper', role: 'storekeeper', status: 'active', createdAt: ts, lastLogin: null },
    { id: 6, username: 'shipper', email: 'ship@wms.local', password: 'password', fullName: 'Lisa Shipper', role: 'shipping_clerk', status: 'active', createdAt: ts, lastLogin: null },
    { id: 7, username: 'procurement', email: 'procure@wms.local', password: 'password', fullName: 'Anna Procurement', role: 'procurement_officer', status: 'active', createdAt: ts, lastLogin: null },
    { id: 8, username: 'auditor', email: 'audit@wms.local', password: 'password', fullName: 'David Auditor', role: 'auditor', status: 'active', createdAt: ts, lastLogin: null },
    { id: 9, username: 'supplier1', email: 'supplier@wms.local', password: 'password', fullName: 'Global Supplies Co', role: 'supplier', status: 'active', createdAt: ts, lastLogin: null },
    { id: 10, username: 'customer1', email: 'customer@wms.local', password: 'password', fullName: 'Retail Customer', role: 'customer', status: 'active', createdAt: ts, lastLogin: null },
  ],
  suppliers: [
    { id: 1, userId: 9, companyName: 'Global Supplies Co', contactPerson: 'Global Supplies Co', phone: '+1-555-0100', email: 'supplier@wms.local', address: '123 Supply Lane, Industrial Park', rating: 4.5, status: 'active' },
    { id: 2, userId: null, companyName: 'Metro Industrial Parts', contactPerson: 'Jane Parts', phone: '+1-555-0200', email: 'parts@metro.local', address: '88 Factory Road', rating: 4.2, status: 'active' },
  ],
  products: [
    { id: 1, sku: 'SKU-001', name: 'Industrial Widget A', description: 'Heavy-duty industrial widget', category: 'Components', unitPrice: 45.99, reorderLevel: 20, status: 'active' },
    { id: 2, sku: 'SKU-002', name: 'Premium Bolt Set', description: 'Stainless steel bolt assortment', category: 'Hardware', unitPrice: 12.5, reorderLevel: 50, status: 'active' },
    { id: 3, sku: 'SKU-003', name: 'Safety Gloves XL', description: 'Cut-resistant safety gloves', category: 'Safety', unitPrice: 8.99, reorderLevel: 100, status: 'active' },
    { id: 4, sku: 'SKU-004', name: 'Pallet Wrap Roll', description: 'Industrial stretch wrap 500m', category: 'Packaging', unitPrice: 22, reorderLevel: 30, status: 'active' },
    { id: 5, sku: 'SKU-005', name: 'LED Work Light', description: 'Rechargeable LED work light', category: 'Equipment', unitPrice: 35, reorderLevel: 15, status: 'active' },
  ],
  locations: [
    { id: 1, zone: 'A', aisle: '01', shelf: '01', binCode: 'A-01-01-01', capacity: 100, status: 'available' },
    { id: 2, zone: 'A', aisle: '01', shelf: '02', binCode: 'A-01-02-01', capacity: 100, status: 'available' },
    { id: 3, zone: 'A', aisle: '02', shelf: '01', binCode: 'A-02-01-01', capacity: 150, status: 'available' },
    { id: 4, zone: 'B', aisle: '01', shelf: '01', binCode: 'B-01-01-01', capacity: 200, status: 'available' },
    { id: 5, zone: 'B', aisle: '02', shelf: '01', binCode: 'B-02-01-01', capacity: 200, status: 'available' },
  ],
  inventory: getDemoInventory(),
  ...demo,
};
