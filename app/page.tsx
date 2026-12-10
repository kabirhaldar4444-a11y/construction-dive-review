import type { Metadata } from 'next';
import { GcrHomeView } from '@/components/GcrHomeView';

export const metadata: Metadata = {
  title: {
    absolute: 'Construction Drive Review — Companies, Projects & Reviews',
  },
};

export default function HomePage() {
  return <GcrHomeView />;
}
