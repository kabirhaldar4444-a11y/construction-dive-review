import type { Metadata } from 'next';
import { NewsCatalog } from '@/components/NewsCatalog';
import { NewsletterBanner } from '@/components/NewsletterBanner';
import { PageLead } from '@/components/PageLead';

export const metadata: Metadata = {
  title: 'News & plans',
};

export default function NewsPage() {
  return (
    <div className="wrap page-shell">
      <PageLead
        kicker="News desk"
        title="News & plans"
        deck="Contract awards, construction milestones, and forward plans from the companies we cover."
      />
      <NewsCatalog />
      <NewsletterBanner />
    </div>
  );
}
