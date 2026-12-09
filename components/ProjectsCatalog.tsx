'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  PROJECT_COUNTRIES,
  PROJECT_SECTORS,
  REGIONS,
  getProjectCountry,
  projects,
} from '@/lib/site-data';
import { Icon } from './Icons';
import { ProjectCard } from './ProjectCard';

export function ProjectsCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const country = searchParams.get('country') || 'All countries';

  const [sector, setSector] = useState<string>('All sectors');
  const [region, setRegion] = useState<string>('All regions');

  const handleCountryChange = (nextCountry: string) => {
    if (nextCountry === 'All countries') {
      router.push('/projects');
    } else {
      router.push(`/projects?country=${encodeURIComponent(nextCountry)}`);
    }
  };

  const matches = projects.filter(
    (p) =>
      (region === 'All regions' || p.region === region) &&
      (sector === 'All sectors' || p.sector === sector) &&
      (country === 'All countries' ||
        getProjectCountry(p.place).toLowerCase() === country.toLowerCase()),
  );

  const hasFilters =
    region !== 'All regions' ||
    sector !== 'All sectors' ||
    country !== 'All countries';

  return (
    <div>
      <div className="ab-page-head">
        <h1 className="ab-page-title">
          {country !== 'All countries'
            ? `List of projects in ${country}`
            : 'List of construction projects'}
        </h1>
        <p className="ab-page-sub">
          Engineering decisions, delivery milestones, and verified project reviews worldwide.
        </p>
      </div>

      <div className="ab-filter-row" role="group" aria-label="Project filters">
        <span className="ab-filter-label">
          <Icon name="sliders" />
          All Filters
        </span>

        <select
          className="ab-filter-select"
          aria-label="Filter by country"
          value={country}
          onChange={(e) => handleCountryChange(e.target.value)}
        >
          <option value="All countries">Country: All</option>
          {PROJECT_COUNTRIES.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name} ({c.count})
            </option>
          ))}
        </select>

        <select
          className="ab-filter-select"
          aria-label="Filter by sector"
          value={sector}
          onChange={(e) => setSector(e.target.value)}
        >
          {PROJECT_SECTORS.map((value) => (
            <option key={value} value={value}>
              {value === 'All sectors' ? 'Sector: All' : value}
            </option>
          ))}
        </select>

        <select
          className="ab-filter-select"
          aria-label="Filter by region"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          {REGIONS.map((value) => (
            <option key={value} value={value}>
              {value === 'All regions' ? 'Region: All' : value}
            </option>
          ))}
        </select>

        {hasFilters && (
          <button
            type="button"
            className="ab-filter-pill is-active"
            onClick={() => {
              setRegion('All regions');
              setSector('All sectors');
              handleCountryChange('All countries');
            }}
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="ab-sort-bar">
        <span className="ab-result-meta">
          Showing {matches.length} {matches.length === 1 ? 'project' : 'projects'}
          {country !== 'All countries' ? ` in ${country}` : ''}
        </span>
        <Link href="/companies" className="ab-rail-link">
          Browse companies →
        </Link>
      </div>

      <div id="project-results">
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
            <p>Choose a different country, region, or sector to see more reviews.</p>
            <button
              type="button"
              className="ab-btn-primary"
              onClick={() => {
                setRegion('All regions');
                setSector('All sectors');
                handleCountryChange('All countries');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
