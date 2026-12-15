import type { Metadata } from 'next';
import { PolicyView } from '@/components/legal/policy-view';

export const metadata: Metadata = { title: 'Cookie Policy' };
export default function CookiePolicyPage() {
  return <PolicyView slug="cookie-policy" />;
}
