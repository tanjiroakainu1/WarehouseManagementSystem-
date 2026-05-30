import { ProfilePage } from '@/components/ProfilePage';
import { warehouseManagerNav } from '@/lib/constants';

export default function WarehouseManagerProfile() {
  return <ProfilePage role="warehouse_manager" navItems={warehouseManagerNav} />;
}
