'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { employeeRatingByCompany } from '@/lib/review-summaries';
import { companies, companyById, projects } from '@/lib/site-data';

export function CompareCompanies() {
  const [firstId, setFirstId] = useState(companies[0]?.id ?? 'tata-projects');
  const [secondId, setSecondId] = useState('larsen-toubro');

  const first = companyById[firstId] ?? companies[0];
  const second = companyById[secondId] ?? companies[1];

  const getProjectCount = (id: string) =>
    projects.filter((p) => p.company === id || p.subcontractor === id).length;

  const firstRating = employeeRatingByCompany[first.id];
  const secondRating = employeeRatingByCompany[second.id];

  return (
    <div>
      <div className="ab-page-head">
        <h1 className="ab-page-title">Compare companies</h1>
        <p className="ab-page-sub">
          Side-by-side comparison of verified ratings, project counts, and engineering focus.
        </p>
      </div>

      <div className="ab-card-panel" style={{ marginBottom: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          <div className="ab-field">
            <label htmlFor="compare-first">First Company</label>
            <select
              id="compare-first"
              value={first.id}
              onChange={(e) => setFirstId(e.target.value)}
            >
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="ab-field">
            <label htmlFor="compare-second">Second Company</label>
            <select
              id="compare-second"
              value={second.id}
              onChange={(e) => setSecondId(e.target.value)}
            >
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        {[
          { company: first, rating: firstRating },
          { company: second, rating: secondRating },
        ].map(({ company, rating }) => (
          <article key={company.id} className="ab-company-card">
            <div className="ab-card-identity" style={{ marginBottom: 16 }}>
              <div className="ab-logo-box">
                <img src={company.logo} alt={company.name} />
              </div>
              <div className="ab-card-title-row">
                <Link href={`/company/${company.id}`} className="ab-card-name">
                  {company.name}
                </Link>
                <div className="ab-card-subtitle">
                  {company.country} · {company.region}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--ab-border)', paddingBottom: 8 }}>
                <span style={{ color: 'var(--muted)' }}>Verified Rating</span>
                <span className="ab-star-badge">
                  ★ {rating ? rating.avg.toFixed(1) : 'N/A'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--ab-border)', paddingBottom: 8 }}>
                <span style={{ color: 'var(--muted)' }}>Total Reviews</span>
                <strong>{rating?.count ?? 0}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--ab-border)', paddingBottom: 8 }}>
                <span style={{ color: 'var(--muted)' }}>Documented Projects</span>
                <strong>{getProjectCount(company.id)}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--muted)', display: 'block', marginBottom: 4 }}>
                  Primary Focus
                </span>
                <strong>{company.focus}</strong>
              </div>
              <p style={{ color: 'var(--muted)', lineHeight: 1.55, marginTop: 4 }}>
                {company.bio}
              </p>
              <Link href={`/company/${company.id}`} className="ab-rail-link">
                View full profile →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

