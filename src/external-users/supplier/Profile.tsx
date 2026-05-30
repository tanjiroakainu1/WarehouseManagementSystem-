import { ProfilePage } from '@/components/ProfilePage';
import { supplierNav } from '@/lib/constants';

export default function SupplierProfile() {
  return <ProfilePage role="supplier" navItems={supplierNav} />;
}
