import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { PageLead } from '@/components/PageLead';
import { ProjectCard } from '@/components/ProjectCard';
import { SaveButton } from '@/components/SaveButton';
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

  return (
    <>
      <Breadcrumb label="News & plans" href="/news" current={story.tag} />
      <div className="article-top">
        <PageLead kicker={story.tag} title={story.title} />
        <SaveButton type="story" id={story.id} title={story.title} withText />
      </div>
      <div className="byline">
        <time dateTime={story.date}>{formatDate(story.date)}</time>
        <span>·</span>
        <Link href={`/company/${company.id}`}>{company.name}</Link>
      </div>
      <div className="reading-layout story-layout">
        <article className="prose">
          <p className="intro">{story.deck}</p>
          <p>{story.body}</p>
          <section>
            <h2>{story.type === 'Plans' ? 'The plan' : 'What follows'}</h2>
            <p>{story.outlook}</p>
          </section>
        </article>
        <aside className="story-related">
          <div className="small-head">From the project desk</div>
          <ProjectCard project={project} />
        </aside>
      </div>
    </>
  );
}

