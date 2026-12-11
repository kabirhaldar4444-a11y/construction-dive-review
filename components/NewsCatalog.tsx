'use client';

import React, { useMemo, useState } from 'react';
import { NEWS_TYPES, stories } from '@/lib/site-data';
import { NewsCard } from './NewsCard';

export function NewsCatalog() {
  const [newsType, setNewsType] = useState<string>('All updates');

  const selected = useMemo(() => {
    return [...stories]
      .filter((s) => newsType === 'All updates' || s.type === newsType)
      .sort((a, b) => {
        const aClark = a.company === 'clark' ? 1 : 0;
        const bClark = b.company === 'clark' ? 1 : 0;
        if (aClark !== bClark) return bClark - aClark;
        return b.date.localeCompare(a.date);
      });
  }, [newsType]);

  return (
    <>
      <div className="chips" role="group" aria-label="News types">
        {NEWS_TYPES.map((value) => (
          <button
            key={value}
            type="button"
            className="chip"
            aria-pressed={newsType === value}
            onClick={() => setNewsType(value)}
          >
            {value}
          </button>
        ))}
      </div>
      <div className="news-list">
        {selected.map((story) => (
          <NewsCard key={story.id} story={story} />
        ))}
      </div>
    </>
  );
}
