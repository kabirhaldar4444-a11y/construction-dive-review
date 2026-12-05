import type { Metadata } from 'next';
import { PageLead } from '@/components/PageLead';
import { ProjectsCatalog } from '@/components/ProjectsCatalog';

export const metadata: Metadata = {
  title: 'Project reviews',
};

export default function ProjectsPage() {
  return (
    <>
      <PageLead
        kicker="Project desk"
        title="Project reviews"
        deck="Engineering decisions, construction challenges, and the companies behind them."
      />
      <ProjectsCatalog />
    </>
  );
}

