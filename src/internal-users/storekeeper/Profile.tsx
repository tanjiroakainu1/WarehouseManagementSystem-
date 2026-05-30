import { ProfilePage } from '@/components/ProfilePage';
import { storekeeperNav } from '@/lib/constants';

export default function StorekeeperProfile() {
  return <ProfilePage role="storekeeper" navItems={storekeeperNav} />;
}
