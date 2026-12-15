import type { Metadata } from 'next';
import { PolicyView } from '@/components/legal/policy-view';

export const metadata: Metadata = { title: 'Community Guidelines' };
export default function CommunityGuidelinesPage() {
  return <PolicyView slug="community-guidelines" />;
}
