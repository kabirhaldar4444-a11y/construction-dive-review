import type { Metadata } from 'next';
import { CompaniesCatalog } from '@/components/CompaniesCatalog';

export const metadata: Metadata = {
  title: 'Companies',
};

export default function CompaniesPage() {
  return <CompaniesCatalog />;
}
