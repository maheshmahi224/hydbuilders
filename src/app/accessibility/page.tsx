import type { Metadata } from 'next';
import { PolicyView } from '@/components/legal/policy-view';

export const metadata: Metadata = { title: 'Accessibility Statement' };
export default function AccessibilityPage() {
  return <PolicyView slug="accessibility" />;
}
