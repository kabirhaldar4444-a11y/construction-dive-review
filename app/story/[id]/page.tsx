import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Icon } from '@/components/Icons';
import { PageLead } from '@/components/PageLead';
import { ProjectCard } from '@/components/ProjectCard';
import {
  companyById,
  formatDate,
  projectById,
  stories,
  storyById,
} from '@/lib/site-data';

export function generateStaticParams() {
  return stories.map((s) => ({ id: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const story = storyById[id];
  return { title: story ? story.title : 'Page not found' };
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const story = storyById[id];
  if (!story) notFound();

  const company = companyById[story.company];
  const project = projectById[story.project];
  const heroImage =
    story.image || `/assets/${project?.image || 'tata-semiconductor-dholera.jpg'}`;
  const paragraphs =
    story.paragraphs && story.paragraphs.length > 0 ? story.paragraphs : [story.body];

  return (
    <div className="wrap page-shell">
      <Breadcrumb label="News & plans" href="/news" current={story.tag} />
      <div className="article-top">
        <PageLead kicker={story.tag} title={story.title} compact />
      </div>
      <div className="byline">
        <time dateTime={story.date}>{formatDate(story.date)}</time>
        <span>·</span>
        <Link href={`/company/${company.id}`}>{company.name}</Link>
      </div>
      <figure className="feature-image">
        <img src={heroImage} alt={story.title} />
      </figure>
      <div className="reading-layout story-layout">
        <article className="prose">
          <p className="intro">{story.deck}</p>
          {paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <section className="assessment">
            <h2>{story.type === 'Plans' ? 'The plan' : 'What comes next'}</h2>
            <p>{story.outlook}</p>
          </section>
          {story.primarySources && story.primarySources.length > 0 && (
            <section
              style={{
                marginTop: 18,
                padding: '16px 20px',
                borderRadius: 12,
                background: '#F8FAFC',
                border: '1px solid var(--gcr-border)',
              }}
            >
              <h2 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--gcr-navy)', marginBottom: 10 }}>
                Primary source records
              </h2>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {story.primarySources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--gcr-blue)', fontWeight: 600, textDecoration: 'underline' }}
                    >
                      {src.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {story.sourceUrl && (
            <div style={{ marginTop: 22 }}>
              <a
                href={story.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ab-btn-primary"
                style={{ background: 'var(--gcr-navy)' }}
              >
                Read full story
                <Icon name="arrow-right" />
              </a>
            </div>
          )}
        </article>
        <aside className="story-related">
          <div className="small-head">From the project desk</div>
          {project && <ProjectCard project={project} />}
        </aside>
      </div>
    </div>
  );
}
