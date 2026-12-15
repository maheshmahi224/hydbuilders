import type { Metadata } from 'next';
import { PolicyView } from '@/components/legal/policy-view';

export const metadata: Metadata = { title: 'Code of Conduct' };
export default function CodeOfConductPage() {
  return <PolicyView slug="code-of-conduct" />;
}
