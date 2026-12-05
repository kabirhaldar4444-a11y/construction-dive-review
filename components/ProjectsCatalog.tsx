'use client';

import React, { useRef, useState } from 'react';
import { PROJECT_SECTORS, REGIONS, projects } from '@/lib/site-data';
import { Icon } from './Icons';
import { ProjectCard } from './ProjectCard';

export function ProjectsCatalog() {
  const [sector, setSector] = useState<string>('All sectors');
  const [region, setRegion] = useState<string>('All regions');
  const sectorRef = useRef<HTMLSelectElement | null>(null);

  const matches = projects.filter(
    (p) =>
      (region === 'All regions' || p.region === region) &&
      (sector === 'All sectors' || p.sector === sector),
  );

  return (
    <>
      <div className="filterbar">
        <label className="select-label">
          <span>Sector</span>
          <select
            ref={sectorRef}
            id="project-sector"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
          >
            {PROJECT_SECTORS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label className="select-label">
          <span>Region</span>
          <select
            id="project-region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            {REGIONS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div id="project-results">
        <p className="result-count">
          {matches.length} project {matches.length === 1 ? 'review' : 'reviews'}
        </p>
        {matches.length ? (
          <div className="project-grid">
            {matches.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="layers" />
            <h2>No matching projects</h2>
            <p>Choose a different region or sector to see more reviews.</p>
            <button
              type="button"
              className="dark-btn"
              onClick={() => {
                setRegion('All regions');
                setSector('All sectors');
                sectorRef.current?.focus();
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}

