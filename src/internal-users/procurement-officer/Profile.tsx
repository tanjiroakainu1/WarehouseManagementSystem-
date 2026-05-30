import { ProfilePage } from '@/components/ProfilePage';
import { procurementOfficerNav } from '@/lib/constants';

export default function ProcurementOfficerProfile() {
  return <ProfilePage role="procurement_officer" navItems={procurementOfficerNav} />;
}
