import React from 'react';
import Link from 'next/link';
import { Icon } from './Icons';
import { SaveButton } from './SaveButton';
import { companyById, formatDate, type Story } from '@/lib/site-data';

export function NewsCard({ story }: { story: Story }) {
  return (
    <article className="news-card">
      <div className="news-card-copy">
        <div className="wire-meta">
          <span className="tag">{story.tag}</span>
          <time dateTime={story.date}>{formatDate(story.date)}</time>
        </div>
        <h3>
          <Link href={`/story/${story.id}`}>{story.title}</Link>
        </h3>
        <p>{story.deck}</p>
        <span className="news-company">
          <Icon name="building" />
          {companyById[story.company].name}
        </span>
      </div>
      <SaveButton type="story" id={story.id} title={story.title} />
    </article>
  );
}

