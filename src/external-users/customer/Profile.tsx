import { ProfilePage } from '@/components/ProfilePage';
import { customerNav } from '@/lib/constants';

export default function CustomerProfile() {
  return <ProfilePage role="customer" navItems={customerNav} />;
}
