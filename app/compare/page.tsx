import type { Metadata } from 'next';
import { CompareCompanies } from '@/components/CompareCompanies';

export const metadata: Metadata = {
  title: 'Compare Companies',
};

export default function ComparePage() {
  return <CompareCompanies />;
}

