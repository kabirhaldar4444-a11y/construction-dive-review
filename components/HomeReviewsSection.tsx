'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { HOME_PICKED_IDS, HOME_SECTORS, projectById, projects } from '@/lib/site-data';
import { Icon } from './Icons';
import { ProjectCard } from './ProjectCard';

export function HomeReviewsSection() {
  const [sector, setSector] = useState<string>('Editor’s picks');

  const items =
    sector === 'Editor’s picks'
      ? HOME_PICKED_IDS.map((id) => projectById[id]).filter(Boolean)
      : projects.filter((p) => p.sector === sector);

  return (
    <section className="home-section" aria-labelledby="featured-projects-heading">
      <div className="home-reviews-layout">
        <div className="home-reviews-intro">
          <p className="eyebrow">
            <i />
            Featured projects
          </p>
          <h2 id="featured-projects-heading">
            Iconic Projects Around the World
          </h2>
          <p className="intro-copy">
            Explore engineering decisions, delivery challenges, and verified
            reviews shaping infrastructure worldwide.
          </p>
          <Link className="btn-teal" href="/projects">
            View All Projects
            <Icon name="arrow-right" />
          </Link>

          <svg
            className="skyline-art"
            viewBox="0 0 260 80"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 78V54h14V38h16v40h10V26h18v52h8V44h16v34h12V16l10-12 10 12v62h10V36h18v42h8V22h16v56h12V40h18v38h10V30h16v48h16V52h14v26"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div>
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
        </div>
      </div>
    </section>
  );
}
