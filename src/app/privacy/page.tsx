import type { Metadata } from 'next';
import { PolicyView } from '@/components/legal/policy-view';

export const metadata: Metadata = { title: 'Privacy Policy' };
export default function PrivacyPage() {
  return <PolicyView slug="privacy" />;
}
