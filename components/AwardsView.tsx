'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { employeeRatingByCompany } from '@/lib/review-summaries';
import { AWARD_EDITIONS, companyById } from '@/lib/site-data';
import { Icon } from './Icons';

const CATEGORIES = [
  'All Categories',
  'Mega Contractors',
  'Global EPCs',
  'Infrastructure & Energy',
  'Industrial Specialists',
] as const;

export function AwardsView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const selectedYear = searchParams.get('year') || '2027';

  const [category, setCategory] = useState<string>('All Categories');

  const edition =
    AWARD_EDITIONS.find((e) => e.year === selectedYear) ?? AWARD_EDITIONS[0];

  const winners = edition.winners.filter(
    (w) => category === 'All Categories' || w.category === category,
  );

  const handleYearChange = (year: string) => {
    router.push(`/awards?year=${year}`);
  };

  return (
    <div>
      <section className="ab-awards-hero">
        <div>
          <span className="ab-awards-badge">
            <Icon name="award" />
            {edition.code} · {edition.status.toUpperCase()}
          </span>
          <h1>{edition.title}</h1>
          <p>{edition.subtitle}</p>
        </div>
        {edition.year === '2027' && (
          <Link href="/reviews" className="ab-btn-primary" style={{ background: '#f43f5e' }}>
            Rate Companies Now
            <Icon name="arrow-right" />
          </Link>
        )}
      </section>

      {/* Edition Year Tabs */}
      <div className="ab-awards-tabs" role="tablist" aria-label="Award editions">
        {AWARD_EDITIONS.map((ed) => (
          <button
            key={ed.year}
            type="button"
            role="tab"
            aria-selected={edition.year === ed.year}
            className={`ab-filter-pill ${edition.year === ed.year ? 'is-active' : ''}`}
            onClick={() => handleYearChange(ed.year)}
          >
            <span>{ed.code}</span>
            {ed.year === '2027' && <span className="ab-rate-pill">RATE NOW</span>}
          </button>
        ))}
      </div>

      {/* Category Filter */}
      <div className="ab-filter-row" role="group" aria-label="Award categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`ab-filter-pill ${category === cat ? 'is-active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Winners Grid */}
      <div className="ab-award-grid">
        {winners.map((entry) => {
          const company = companyById[entry.companyId];
          const rating = employeeRatingByCompany[entry.companyId];
          if (!company) return null;

          return (
            <article key={`${edition.year}-${entry.companyId}`} className="ab-award-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="ab-award-rank">
                  #{entry.rank} · {entry.badge}
                </span>
                <span style={{ fontSize: '0.76rem', color: 'var(--muted)', fontWeight: 600 }}>
                  {entry.category}
                </span>
              </div>

              <div className="ab-card-identity">
                <Link href={`/company/${company.id}`} className="ab-logo-box">
                  <img src={company.logo} alt={company.name} />
                </Link>
                <div className="ab-card-title-row">
                  <Link href={`/company/${company.id}`} className="ab-card-name">
                    {company.name}
                  </Link>
                  {rating && (
                    <div className="ab-rating-line">
                      <span className="ab-star-badge">★ {rating.avg.toFixed(1)}</span>
                      <span className="ab-rating-count">({rating.count} reviews)</span>
                    </div>
                  )}
                  <div className="ab-card-subtitle">{company.country}</div>
                </div>
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--ink)', lineHeight: 1.5 }}>
                {entry.highlight}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 8 }}>
                <Link href={`/company/${company.id}`} className="ab-rail-link">
                  View company →
                </Link>
                {edition.year === '2027' && (
                  <Link href={`/reviews/employee/${company.id}`} className="ab-rail-link">
                    Rate firm
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

