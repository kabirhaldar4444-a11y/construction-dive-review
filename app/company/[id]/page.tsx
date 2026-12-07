import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Icon } from '@/components/Icons';
import { NewsCard } from '@/components/NewsCard';
import { PageLead } from '@/components/PageLead';
import { ProjectCard } from '@/components/ProjectCard';
import { ReaderReviews } from '@/components/ReaderReviews';
import { SectionHead } from '@/components/SectionHead';
import { companies, companyById, projects, stories } from '@/lib/site-data';

export function generateStaticParams() {
  return companies.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const company = companyById[id];
  return { title: company ? company.name : 'Page not found' };
}

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const company = companyById[id];
  if (!company) notFound();

  const companyProjects = projects.filter(
    (p) => p.company === company.id || p.subcontractor === company.id,
  );
  const relatedStories = stories.filter((s) => s.company === company.id);

  return (
    <div className="wrap page-shell">
      <Breadcrumb
        label="Companies"
        href="/companies"
        current={company.short}
      />
      <div className="profile-head">
        <span className="company-logo-box company-logo-profile">
          <img
            className="company-logo-img"
            src={company.logo}
            alt={`${company.name} logo`}
          />
        </span>
        <div>
          <PageLead kicker="Company profile" title={company.name} compact />
          <span className="location">
            <Icon name="globe" />
            {company.country}
          </span>
        </div>
      </div>
      <div className="profile-intro">
        <div>
          <h2>Company overview</h2>
          <p>{company.bio}</p>
        </div>
        <div>
          <h2>Delivery role</h2>
          <p>{company.role}</p>
        </div>
      </div>
      <section className="related-block">
        <SectionHead
          title="Reviewed projects"
          href="/projects"
          label="All project reviews"
        />
        <div className="project-grid">
          {companyProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
      <ReaderReviews kind="employee" subject={company.id} />
      {relatedStories.length > 0 && (
        <section className="related-block">
          <SectionHead
            title="News & plans"
            href="/news"
            label="All updates"
          />
          <div className="news-list compact">
            {relatedStories.map((story) => (
              <NewsCard key={story.id} story={story} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
