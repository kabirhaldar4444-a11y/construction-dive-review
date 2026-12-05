import type { Metadata } from 'next';
import { CompaniesCatalog } from '@/components/CompaniesCatalog';
import { PageLead } from '@/components/PageLead';

export const metadata: Metadata = {
  title: 'Companies',
};

export default function CompaniesPage() {
  return (
    <>
      <PageLead
        kicker="Company directory"
        title="Companies"
        deck="Explore each contractor’s projects, delivery roles, and reported plans."
      />
      <CompaniesCatalog />
    </>
  );
}

