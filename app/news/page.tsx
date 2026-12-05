import type { Metadata } from 'next';
import { NewsCatalog } from '@/components/NewsCatalog';
import { PageLead } from '@/components/PageLead';

export const metadata: Metadata = {
  title: 'News & plans',
};

export default function NewsPage() {
  return (
    <>
      <PageLead
        kicker="News desk"
        title="News & plans"
        deck="Contract awards, construction milestones, and forward plans from the companies we cover."
      />
      <NewsCatalog />
    </>
  );
}

