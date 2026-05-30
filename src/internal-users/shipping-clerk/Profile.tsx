import { ProfilePage } from '@/components/ProfilePage';
import { shippingClerkNav } from '@/lib/constants';

export default function ShippingClerkProfile() {
  return <ProfilePage role="shipping_clerk" navItems={shippingClerkNav} />;
}
