import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Icon } from '@/components/Icons';
import { NewsCard } from '@/components/NewsCard';
import { PageLead } from '@/components/PageLead';
import { ReaderReviews } from '@/components/ReaderReviews';
import { SaveButton } from '@/components/SaveButton';
import { SectionHead } from '@/components/SectionHead';
import { companyById, projectById, projects, stories } from '@/lib/site-data';

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projectById[id];
  return { title: project ? project.title : 'Page not found' };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projectById[id];
  if (!project) notFound();

  const company = companyById[project.company];
  const sub = project.subcontractor ? companyById[project.subcontractor] : null;
  const relatedStories = stories.filter((s) => s.company === company.id);

  return (
    <>
      <Breadcrumb
        label="Project reviews"
        href="/projects"
        current={project.title}
      />
      <div className="article-top">
        <div>
          <PageLead
            kicker="Project review"
            title={project.title}
            deck={project.deck}
          />
        </div>
        <SaveButton
          type="project"
          id={project.id}
          title={project.title}
          withText
        />
      </div>
      <div className="byline">
        <span className="location">
          <Icon name="pin" />
          {project.place}
        </span>
        <span>·</span>
        <Link href={`/company/${company.id}`}>{company.name}</Link>
        {sub && (
          <>
            <span>·</span>
            Subcontractor:{' '}
            <Link href={`/company/${sub.id}`}>{sub.name}</Link>
          </>
        )}
        <span>·</span>
        {project.status}
      </div>
      <figure className="feature-image">
        <img
          src={`/assets/${project.image}`}
          alt={project.alt}
          className={`photo-${project.id}`}
        />
        <figcaption>
          {project.alt}{' '}
          <Link href={`/photography#${project.id}`}>Photo credit</Link>
        </figcaption>
      </figure>
      <div className="reading-layout">
        <article className="prose">
          <p className="intro">{project.intro}</p>
          {project.sections.map(([heading, text]) => (
            <section
              key={heading}
              className={heading === 'Our assessment' ? 'assessment' : undefined}
            >
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
        </article>
        <aside className="facts">
          <h2>Project facts</h2>
          <dl>
            {project.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div>
              <dt>Contractor in focus</dt>
              <dd>
                <Link href={`/company/${company.id}`}>{company.name}</Link>
              </dd>
            </div>
            {sub && (
              <div>
                <dt>Subcontractor</dt>
                <dd>
                  <Link href={`/company/${sub.id}`}>{sub.name}</Link>
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </div>
      <ReaderReviews kind="customer" subject={project.id} />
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
    </>
  );
}

