import type { Metadata } from 'next';
import { NewsletterBanner } from '@/components/NewsletterBanner';
import { PageLead } from '@/components/PageLead';
import { ProjectsCatalog } from '@/components/ProjectsCatalog';

export const metadata: Metadata = {
  title: 'Project reviews',
};

export default function ProjectsPage() {
  return (
    <div className="wrap page-shell">
      <PageLead
        kicker="Project desk"
        title="Project reviews"
        deck="Engineering decisions, construction challenges, and the companies behind them."
      />
      <ProjectsCatalog />
      <NewsletterBanner />
    </div>
  );
}
