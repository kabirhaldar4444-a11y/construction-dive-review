'use client';

import React from 'react';
import Link from 'next/link';
import { projectById, storyById } from '@/lib/site-data';
import { Icon } from './Icons';
import { NewsCard } from './NewsCard';
import { ProjectCard } from './ProjectCard';
import { useSaved } from './SavedProvider';
import { SectionHead } from './SectionHead';

export function SavedArticles() {
  const { saved } = useSaved();
  const items = saved.slice().reverse();
  const savedProjects = items
    .filter((k) => k.startsWith('project/'))
    .map((k) => projectById[k.slice(8)])
    .filter(Boolean);
  const savedStories = items
    .filter((k) => k.startsWith('story/'))
    .map((k) => storyById[k.slice(6)])
    .filter(Boolean);

  if (!items.length) {
    return (
      <div className="empty-state">
        <Icon name="layers" />
        <h2>Your reading list is empty</h2>
        <p>Use the bookmark on a project review or news story to save it here.</p>
        <Link className="dark-btn" href="/projects">
          Browse project reviews
        </Link>
      </div>
    );
  }

  return (
    <>
      {savedProjects.length > 0 && (
        <section>
          <SectionHead title="Project reviews" />
          <div className="project-grid">
            {savedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}
      {savedStories.length > 0 && (
        <section className="related-block">
          <SectionHead title="News & plans" />
          <div className="news-list">
            {savedStories.map((story) => (
              <NewsCard key={story.id} story={story} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

