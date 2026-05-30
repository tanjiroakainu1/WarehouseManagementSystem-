import { ProfilePage } from '@/components/ProfilePage';
import { superAdminNav } from '@/lib/constants';

export default function SuperAdminProfile() {
  return <ProfilePage role="super_admin" navItems={superAdminNav} />;
}
