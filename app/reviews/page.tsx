import type { Metadata } from 'next';
import { ReviewsHub } from '@/components/ReviewsHub';

export const metadata: Metadata = {
  title: 'Reader reviews',
};

export default function ReviewsPage() {
  return <ReviewsHub kind="customer" subject="" />;
}

