import React from 'react';
import Link from 'next/link';
import { Icon } from './Icons';
import { companyById, formatDate, projectById, type Story } from '@/lib/site-data';

export function NewsCard({ story }: { story: Story }) {
  const proj = projectById[story.project];
  const thumb = story.image || `/assets/${proj?.image || 'tata-semiconductor-dholera.jpg'}`;

  return (
    <article className="news-card" style={{ overflow: 'hidden', padding: 0, display: 'flex', flexDirection: 'column' }}>
      <Link
        href={`/story/${story.id}`}
        style={{
          display: 'block',
          height: 170,
          overflow: 'hidden',
          position: 'relative',
          background: '#E2E8F0',
        }}
      >
        <img
          src={thumb}
          alt={story.title}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <span
          className="gcr-badge-blue"
          style={{ position: 'absolute', left: 12, bottom: 10 }}
        >
          {story.type}
        </span>
      </Link>
      <div className="news-card-copy" style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <div className="wire-meta">
            <span className="tag">{story.tag}</span>
            <time dateTime={story.date}>{formatDate(story.date)}</time>
          </div>
          <h3>
            <Link href={`/story/${story.id}`}>{story.title}</Link>
          </h3>
          <p>{story.deck}</p>
        </div>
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
            {companyById[story.company]?.name || story.company}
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
