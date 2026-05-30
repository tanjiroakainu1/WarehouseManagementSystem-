import { ProfilePage } from '@/components/ProfilePage';
import { auditorNav } from '@/lib/constants';

export default function AuditorProfile() {
  return <ProfilePage role="auditor" navItems={auditorNav} />;
}
