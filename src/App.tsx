import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthPage } from '@/auth/AuthPage';
import { FloatingAssistant } from '@/components/assistant/FloatingAssistant';
import { useWmsData } from '@/hooks/useWmsData';
import { ROLE_HOME, ROUTES } from '@/lib/constants';
import HomePage from '@/pages/HomePage';

// Super Admin
import SuperAdminDashboard from '@/internal-users/super-admin/Dashboard';
import SuperAdminUsers from '@/internal-users/super-admin/Users';
import SuperAdminReports from '@/internal-users/super-admin/Reports';
import SuperAdminProfile from '@/internal-users/super-admin/Profile';

// Warehouse Manager
import WarehouseManagerDashboard from '@/internal-users/warehouse-manager/Dashboard';
import WarehouseManagerOperations from '@/internal-users/warehouse-manager/Operations';
import WarehouseManagerApprovals from '@/internal-users/warehouse-manager/Approvals';
import WarehouseManagerInventoryOverview from '@/internal-users/warehouse-manager/InventoryOverview';
import WarehouseManagerTasks from '@/internal-users/warehouse-manager/Tasks';
import WarehouseManagerAnalytics from '@/internal-users/warehouse-manager/Analytics';
import WarehouseManagerReports from '@/internal-users/warehouse-manager/Reports';
import WarehouseManagerProfile from '@/internal-users/warehouse-manager/Profile';

// Inventory Controller
import InventoryControllerDashboard from '@/internal-users/inventory-controller/Dashboard';
import InventoryControllerInventory from '@/internal-users/inventory-controller/Inventory';
import InventoryControllerAdjustments from '@/internal-users/inventory-controller/Adjustments';
import InventoryControllerAudits from '@/internal-users/inventory-controller/Audits';
import InventoryControllerLowStock from '@/internal-users/inventory-controller/LowStock';
import InventoryControllerReports from '@/internal-users/inventory-controller/Reports';
import InventoryControllerProfile from '@/internal-users/inventory-controller/Profile';

// Receiving Clerk
import ReceivingClerkDashboard from '@/internal-users/receiving-clerk/Dashboard';
import ReceivingClerkShipmentsIn from '@/internal-users/receiving-clerk/ShipmentsIn';
import ReceivingClerkVerify from '@/internal-users/receiving-clerk/Verify';
import ReceivingClerkDamagedGoods from '@/internal-users/receiving-clerk/DamagedGoods';
import ReceivingClerkDocuments from '@/internal-users/receiving-clerk/Documents';
import ReceivingClerkProfile from '@/internal-users/receiving-clerk/Profile';

// Storekeeper
import StorekeeperDashboard from '@/internal-users/storekeeper/Dashboard';
import StorekeeperStorage from '@/internal-users/storekeeper/Storage';
import StorekeeperPicking from '@/internal-users/storekeeper/Picking';
import StorekeeperPacking from '@/internal-users/storekeeper/Packing';
import StorekeeperTransfers from '@/internal-users/storekeeper/Transfers';
import StorekeeperMovements from '@/internal-users/storekeeper/Movements';
import StorekeeperProfile from '@/internal-users/storekeeper/Profile';

// Shipping Clerk
import ShippingClerkDashboard from '@/internal-users/shipping-clerk/Dashboard';
import ShippingClerkOrders from '@/internal-users/shipping-clerk/Orders';
import ShippingClerkPrepareShipment from '@/internal-users/shipping-clerk/PrepareShipment';
import ShippingClerkDocuments from '@/internal-users/shipping-clerk/Documents';
import ShippingClerkTracking from '@/internal-users/shipping-clerk/Tracking';
import ShippingClerkProfile from '@/internal-users/shipping-clerk/Profile';

// Procurement Officer
import ProcurementOfficerDashboard from '@/internal-users/procurement-officer/Dashboard';
import ProcurementPurchaseRequests from '@/internal-users/procurement-officer/PurchaseRequests';
import ProcurementPurchaseOrders from '@/internal-users/procurement-officer/PurchaseOrders';
import ProcurementSuppliers from '@/internal-users/procurement-officer/Suppliers';
import ProcurementReplenishment from '@/internal-users/procurement-officer/Replenishment';
import ProcurementOfficerProfile from '@/internal-users/procurement-officer/Profile';

// Auditor
import AuditorDashboard from '@/internal-users/auditor/Dashboard';
import AuditorInventoryRecords from '@/internal-users/auditor/InventoryRecords';
import AuditorTransactions from '@/internal-users/auditor/Transactions';
import AuditorAuditTrail from '@/internal-users/auditor/AuditTrail';
import AuditorReports from '@/internal-users/auditor/Reports';
import AuditorProfile from '@/internal-users/auditor/Profile';

// Supplier
import SupplierDashboard from '@/external-users/supplier/Dashboard';
import SupplierPurchaseOrders from '@/external-users/supplier/PurchaseOrders';
import SupplierDeliveries from '@/external-users/supplier/Deliveries';
import SupplierSchedule from '@/external-users/supplier/Schedule';
import SupplierInvoices from '@/external-users/supplier/Invoices';
import SupplierProfile from '@/external-users/supplier/Profile';

// Customer
import CustomerDashboard from '@/external-users/customer/Dashboard';
import CustomerOrders from '@/external-users/customer/Orders';
import CustomerShipments from '@/external-users/customer/Shipments';
import CustomerTracking from '@/external-users/customer/Tracking';
import CustomerProfile from '@/external-users/customer/Profile';

function HomeRedirect() {
  const { currentUser } = useWmsData();
  if (currentUser) return <Navigate to={ROLE_HOME[currentUser.role]} replace />;
  return <HomePage />;
}

export default function App() {
  return (
    <>
      <Routes>
      <Route path={ROUTES.home} element={<HomeRedirect />} />
      <Route path={ROUTES.login} element={<AuthPage />} />

      {/* Super Admin */}
      <Route path="/internal-users/super-admin/dashboard" element={<SuperAdminDashboard />} />
      <Route path="/internal-users/super-admin/users" element={<SuperAdminUsers />} />
      <Route path="/internal-users/super-admin/reports" element={<SuperAdminReports />} />
      <Route path="/internal-users/super-admin/profile" element={<SuperAdminProfile />} />

      {/* Warehouse Manager */}
      <Route path="/internal-users/warehouse-manager/dashboard" element={<WarehouseManagerDashboard />} />
      <Route path="/internal-users/warehouse-manager/operations" element={<WarehouseManagerOperations />} />
      <Route path="/internal-users/warehouse-manager/approvals" element={<WarehouseManagerApprovals />} />
      <Route path="/internal-users/warehouse-manager/inventory-overview" element={<WarehouseManagerInventoryOverview />} />
      <Route path="/internal-users/warehouse-manager/tasks" element={<WarehouseManagerTasks />} />
      <Route path="/internal-users/warehouse-manager/analytics" element={<WarehouseManagerAnalytics />} />
      <Route path="/internal-users/warehouse-manager/reports" element={<WarehouseManagerReports />} />
      <Route path="/internal-users/warehouse-manager/profile" element={<WarehouseManagerProfile />} />

      {/* Inventory Controller */}
      <Route path="/internal-users/inventory-controller/dashboard" element={<InventoryControllerDashboard />} />
      <Route path="/internal-users/inventory-controller/inventory" element={<InventoryControllerInventory />} />
      <Route path="/internal-users/inventory-controller/adjustments" element={<InventoryControllerAdjustments />} />
      <Route path="/internal-users/inventory-controller/audits" element={<InventoryControllerAudits />} />
      <Route path="/internal-users/inventory-controller/low-stock" element={<InventoryControllerLowStock />} />
      <Route path="/internal-users/inventory-controller/reports" element={<InventoryControllerReports />} />
      <Route path="/internal-users/inventory-controller/profile" element={<InventoryControllerProfile />} />

      {/* Receiving Clerk */}
      <Route path="/internal-users/receiving-clerk/dashboard" element={<ReceivingClerkDashboard />} />
      <Route path="/internal-users/receiving-clerk/shipments-in" element={<ReceivingClerkShipmentsIn />} />
      <Route path="/internal-users/receiving-clerk/verify" element={<ReceivingClerkVerify />} />
      <Route path="/internal-users/receiving-clerk/damaged-goods" element={<ReceivingClerkDamagedGoods />} />
      <Route path="/internal-users/receiving-clerk/documents" element={<ReceivingClerkDocuments />} />
      <Route path="/internal-users/receiving-clerk/profile" element={<ReceivingClerkProfile />} />

      {/* Storekeeper */}
      <Route path="/internal-users/storekeeper/dashboard" element={<StorekeeperDashboard />} />
      <Route path="/internal-users/storekeeper/storage" element={<StorekeeperStorage />} />
      <Route path="/internal-users/storekeeper/picking" element={<StorekeeperPicking />} />
      <Route path="/internal-users/storekeeper/packing" element={<StorekeeperPacking />} />
      <Route path="/internal-users/storekeeper/transfers" element={<StorekeeperTransfers />} />
      <Route path="/internal-users/storekeeper/movements" element={<StorekeeperMovements />} />
      <Route path="/internal-users/storekeeper/profile" element={<StorekeeperProfile />} />

      {/* Shipping Clerk */}
      <Route path="/internal-users/shipping-clerk/dashboard" element={<ShippingClerkDashboard />} />
      <Route path="/internal-users/shipping-clerk/orders" element={<ShippingClerkOrders />} />
      <Route path="/internal-users/shipping-clerk/prepare-shipment" element={<ShippingClerkPrepareShipment />} />
      <Route path="/internal-users/shipping-clerk/documents" element={<ShippingClerkDocuments />} />
      <Route path="/internal-users/shipping-clerk/tracking" element={<ShippingClerkTracking />} />
      <Route path="/internal-users/shipping-clerk/profile" element={<ShippingClerkProfile />} />

      {/* Procurement Officer */}
      <Route path="/internal-users/procurement-officer/dashboard" element={<ProcurementOfficerDashboard />} />
      <Route path="/internal-users/procurement-officer/purchase-requests" element={<ProcurementPurchaseRequests />} />
      <Route path="/internal-users/procurement-officer/purchase-orders" element={<ProcurementPurchaseOrders />} />
      <Route path="/internal-users/procurement-officer/suppliers" element={<ProcurementSuppliers />} />
      <Route path="/internal-users/procurement-officer/replenishment" element={<ProcurementReplenishment />} />
      <Route path="/internal-users/procurement-officer/profile" element={<ProcurementOfficerProfile />} />

      {/* Auditor */}
      <Route path="/internal-users/auditor/dashboard" element={<AuditorDashboard />} />
      <Route path="/internal-users/auditor/inventory-records" element={<AuditorInventoryRecords />} />
      <Route path="/internal-users/auditor/transactions" element={<AuditorTransactions />} />
      <Route path="/internal-users/auditor/audit-trail" element={<AuditorAuditTrail />} />
      <Route path="/internal-users/auditor/reports" element={<AuditorReports />} />
      <Route path="/internal-users/auditor/profile" element={<AuditorProfile />} />

      {/* Supplier */}
      <Route path="/external-users/supplier/dashboard" element={<SupplierDashboard />} />
      <Route path="/external-users/supplier/purchase-orders" element={<SupplierPurchaseOrders />} />
      <Route path="/external-users/supplier/deliveries" element={<SupplierDeliveries />} />
      <Route path="/external-users/supplier/schedule" element={<SupplierSchedule />} />
      <Route path="/external-users/supplier/invoices" element={<SupplierInvoices />} />
      <Route path="/external-users/supplier/profile" element={<SupplierProfile />} />

      {/* Customer */}
      <Route path="/external-users/customer/dashboard" element={<CustomerDashboard />} />
      <Route path="/external-users/customer/orders" element={<CustomerOrders />} />
      <Route path="/external-users/customer/shipments" element={<CustomerShipments />} />
      <Route path="/external-users/customer/tracking" element={<CustomerTracking />} />
      <Route path="/external-users/customer/profile" element={<CustomerProfile />} />

      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <FloatingAssistant />
    </>
  );
}
