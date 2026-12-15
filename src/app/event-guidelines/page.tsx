import type { Metadata } from 'next';
import { PolicyView } from '@/components/legal/policy-view';

export const metadata: Metadata = { title: 'Event Guidelines' };
export default function EventGuidelinesPage() {
  return <PolicyView slug="event-guidelines" />;
}
