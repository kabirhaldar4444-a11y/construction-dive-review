import type { Metadata } from 'next';
import { ReviewsHub } from '@/components/ReviewsHub';

export const metadata: Metadata = {
  title: 'Reader reviews',
};

export default async function ReviewsSubjectPage({
  params,
}: {
  params: Promise<{ kind: string; subject: string }>;
}) {
  const { kind, subject } = await params;
  return <ReviewsHub kind={kind} subject={subject} />;
}

