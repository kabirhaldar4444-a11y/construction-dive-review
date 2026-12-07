import React from 'react';
import Link from 'next/link';
import { Icon } from './Icons';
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
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginTop: '14px',
            flexWrap: 'wrap',
          }}
        >
          <span className="news-company" style={{ marginTop: 0 }}>
            <Icon name="building" />
            {companyById[story.company].name}
          </span>
          <Link className="card-read-link" href={`/story/${story.id}`}>
            Read more
            <Icon name="arrow-right" />
          </Link>
        </div>
      </div>
    </article>
  );
}
