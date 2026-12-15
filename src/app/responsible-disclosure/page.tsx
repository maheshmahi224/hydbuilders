import type { Metadata } from 'next';
import { PolicyView } from '@/components/legal/policy-view';

export const metadata: Metadata = { title: 'Responsible Disclosure' };
export default function ResponsibleDisclosurePage() {
  return <PolicyView slug="responsible-disclosure" />;
}
