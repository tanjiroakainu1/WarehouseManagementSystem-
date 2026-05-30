import { ProfilePage } from '@/components/ProfilePage';
import { receivingClerkNav } from '@/lib/constants';

export default function ReceivingClerkProfile() {
  return <ProfilePage role="receiving_clerk" navItems={receivingClerkNav} />;
}
