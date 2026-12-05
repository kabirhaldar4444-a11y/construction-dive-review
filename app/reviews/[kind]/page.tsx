import type { Metadata } from 'next';
import { ReviewsHub } from '@/components/ReviewsHub';

export const metadata: Metadata = {
  title: 'Reader reviews',
};

export default async function ReviewsKindPage({
  params,
}: {
  params: Promise<{ kind: string }>;
}) {
  const { kind } = await params;
  return <ReviewsHub kind={kind} subject="" />;
}

