import { ProfilePage } from '@/components/ProfilePage';
import { inventoryControllerNav } from '@/lib/constants';

export default function InventoryControllerProfile() {
  return <ProfilePage role="inventory_controller" navItems={inventoryControllerNav} />;
}
