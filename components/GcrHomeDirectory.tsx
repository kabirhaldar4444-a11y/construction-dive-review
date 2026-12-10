'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Icon } from './Icons';
import { employeeRatingByCompany } from '@/lib/review-summaries';
import { companies, companyById, projects } from '@/lib/site-data';

type FilterTab = 'all' | 'india' | 'global';

export function GcrHomeDirectory() {
  const [tab, setTab] = useState<FilterTab>('all');
  const [showAll, setShowAll] = useState(false);

  const indianCompanies = companies.filter((c) => c.country === 'India');
  const globalCompanies = companies.filter((c) => c.country !== 'India');

  const filtered =
    tab === 'india'
      ? indianCompanies
      : tab === 'global'
        ? globalCompanies
        : companies;

  const visible = showAll ? filtered : filtered.slice(0, 9);

  return (
    <section className="gcr-directory-section" aria-labelledby="directory-heading">
      <div className="gcr-section-head">
        <h2 id="directory-heading" className="gcr-section-title">
          Top Indian &amp; Global <span>Contractors ({companies.length})</span>
        </h2>
        <Link href="/companies" className="gcr-view-all">
          Full Directory <Icon name="arrow-right" />
        </Link>
      </div>

      <div className="gcr-filter-tabs" role="tablist" aria-label="Filter contractors by region">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'all'}
          className={`gcr-tab-btn ${tab === 'all' ? 'is-active' : ''}`}
          onClick={() => {
            setTab('all');
            setShowAll(false);
          }}
        >
          All Companies ({companies.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'india'}
          className={`gcr-tab-btn ${tab === 'india' ? 'is-active' : ''}`}
          onClick={() => {
            setTab('india');
            setShowAll(false);
          }}
        >
          Indian Construction Companies ({indianCompanies.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'global'}
          className={`gcr-tab-btn ${tab === 'global' ? 'is-active' : ''}`}
          onClick={() => {
            setTab('global');
            setShowAll(false);
          }}
        >
          Global ENR Top 40 ({globalCompanies.length})
        </button>
      </div>

      <div className="gcr-company-grid">
        {visible.map((company) => {
          const rating = employeeRatingByCompany[company.id];
          const activeProject = projects.find(
            (p) => p.company === company.id || p.subcontractor === company.id,
          );
          const sub =
            activeProject?.subcontractor
              ? companyById[activeProject.subcontractor]
              : null;

          return (
            <article key={company.id} className="gcr-company-card">
              <div className="gcr-company-top">
                <Link href={`/company/${company.id}`} className="gcr-company-logo">
                  <img src={company.logo} alt={company.name} loading="lazy" />
                </Link>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <Link href={`/company/${company.id}`} className="gcr-company-name">
                    {company.name}
                  </Link>
                  <div className="gcr-company-meta">
                    {company.country} · {rating ? `★ ${rating.avg.toFixed(1)}` : 'Verified'}
                  </div>
                </div>
              </div>

              {activeProject && (
                <Link
                  href={`/project/${activeProject.id}`}
                  className="gcr-company-project-pill"
                >
                  <small>Ongoing Project · {activeProject.status}</small>
                  <span>{activeProject.title}</span>
                </Link>
              )}

              {sub && company.country === 'India' && (
                <div className="gcr-sub-tag">
                  <span>Subcontractor: {sub.name}</span>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {filtered.length > 9 && (
        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            className="gcr-tab-btn"
            onClick={() => setShowAll((v) => !v)}
          >
            {showAll
              ? 'Show Fewer Companies'
              : `Show All ${filtered.length} Companies`}
          </button>
        </div>
      )}
    </section>
  );
}

