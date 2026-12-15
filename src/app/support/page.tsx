import type { Metadata } from 'next';
import { PolicyView } from '@/components/legal/policy-view';

export const metadata: Metadata = { title: 'Support' };
export default function SupportPage() {
  return <PolicyView slug="support" />;
}
