import type { Metadata } from 'next';
import { PolicyView } from '@/components/legal/policy-view';

export const metadata: Metadata = { title: 'Terms of Use' };
export default function TermsPage() {
  return <PolicyView slug="terms" />;
}
