'use client';

import React, { useState } from 'react';
import { HOME_PICKED_IDS, HOME_SECTORS, projectById, projects } from '@/lib/site-data';
import { ProjectCard } from './ProjectCard';
import { SectionHead } from './SectionHead';

export function HomeReviewsSection() {
  const [sector, setSector] = useState<string>('Editor’s picks');

  const items =
    sector === 'Editor’s picks'
      ? HOME_PICKED_IDS.map((id) => projectById[id]).filter(Boolean)
      : projects.filter((p) => p.sector === sector);

  return (
    <section className="home-reviews">
      <SectionHead
        title="Project reviews"
        href="/projects"
        label="All project reviews"
      />
      <div id="home-filters">
        <div className="chips" role="group" aria-label="Review sectors">
          {HOME_SECTORS.map((value) => (
            <button
              key={value}
              type="button"
              className="chip"
              aria-pressed={sector === value}
              onClick={() => setSector(value)}
            >
              {value}
            </button>
          ))}
        </div>
      </div>
      <div className="project-grid" id="home-cards">
        {items.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

