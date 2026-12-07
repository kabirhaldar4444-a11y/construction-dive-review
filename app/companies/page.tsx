import type { Metadata } from 'next';
import { CompaniesCatalog } from '@/components/CompaniesCatalog';
import { NewsletterBanner } from '@/components/NewsletterBanner';
import { PageLead } from '@/components/PageLead';

export const metadata: Metadata = {
  title: 'Companies',
};

export default function CompaniesPage() {
  return (
    <div className="wrap page-shell">
      <PageLead
        kicker="Company directory"
        title="Companies"
        deck="Explore each contractor’s projects, delivery roles, and reported plans."
      />
      <CompaniesCatalog />
      <NewsletterBanner />
    </div>
  );
}
