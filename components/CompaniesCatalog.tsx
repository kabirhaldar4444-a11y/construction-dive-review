'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { employeeRatingByCompany } from '@/lib/review-summaries';
import { COMPANY_REGIONS, companies, projects } from '@/lib/site-data';
import { Icon } from './Icons';

export function CompaniesCatalog() {
  const [region, setRegion] = useState<string>('All regions');
  const [country, setCountry] = useState<string>('All countries');
  const [minRating, setMinRating] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'name'>('popular');
  const [followed, setFollowed] = useState<Record<string, boolean>>({});

  const countryOptions = useMemo(() => {
    const set = new Set(companies.map((c) => c.country));
    return ['All countries', ...Array.from(set).sort()];
  }, []);

  const projectCountByCompany = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of projects) {
      counts[p.company] = (counts[p.company] ?? 0) + 1;
      if (p.subcontractor) {
        counts[p.subcontractor] = (counts[p.subcontractor] ?? 0) + 1;
      }
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const list = companies.filter((c) => {
      if (region !== 'All regions' && c.region !== region) return false;
      if (country !== 'All countries' && c.country !== country) return false;
      if (minRating !== 'all') {
        const rating = employeeRatingByCompany[c.id]?.avg ?? 0;
        if (rating < Number(minRating)) return false;
      }
      return true;
    });

    if (sortBy === 'rating') {
      return [...list].sort(
        (a, b) =>
          (employeeRatingByCompany[b.id]?.avg ?? 0) -
          (employeeRatingByCompany[a.id]?.avg ?? 0),
      );
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [region, country, minRating, sortBy]);

  const toggleFollow = (id: string) => {
    setFollowed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const hasFilters =
    region !== 'All regions' || country !== 'All countries' || minRating !== 'all';

  return (
    <div>
      <div className="ab-page-head">
        <h1 className="ab-page-title">
          List of companies
          {country !== 'All countries'
            ? ` in ${country}`
            : region !== 'All regions'
              ? ` in ${region}`
              : ''}
        </h1>
        <p className="ab-page-sub">
          Explore verified contractor ratings, active mega-projects, and engineering specialties.
        </p>
      </div>

      {/* Horizontal Filter Pill Bar */}
      <div className="ab-filter-row" role="group" aria-label="Company filters">
        <span className="ab-filter-label">
          <Icon name="sliders" />
          All Filters
        </span>

        <select
          className="ab-filter-select"
          aria-label="Filter by region"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          {COMPANY_REGIONS.map((r) => (
            <option key={r} value={r}>
              {r === 'All regions' ? 'Region: All' : r}
            </option>
          ))}
        </select>

        <select
          className="ab-filter-select"
          aria-label="Filter by country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          {countryOptions.map((c) => (
            <option key={c} value={c}>
              {c === 'All countries' ? 'Location: All' : c}
            </option>
          ))}
        </select>

        <select
          className="ab-filter-select"
          aria-label="Filter by rating"
          value={minRating}
          onChange={(e) => setMinRating(e.target.value)}
        >
          <option value="all">Rating: All</option>
          <option value="4.5">★ 4.5 &amp; above</option>
          <option value="4.0">★ 4.0 &amp; above</option>
        </select>

        {hasFilters && (
          <button
            type="button"
            className="ab-filter-pill is-active"
            onClick={() => {
              setRegion('All regions');
              setCountry('All countries');
              setMinRating('all');
            }}
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="ab-sort-bar">
        <select
          className="ab-sort-select"
          aria-label="Sort companies"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'popular' | 'rating' | 'name')}
        >
          <option value="popular">Popular</option>
          <option value="rating">Highest Rated</option>
          <option value="name">Alphabetical (A–Z)</option>
        </select>
        <span className="ab-result-meta">
          Showing {filtered.length} {filtered.length === 1 ? 'company' : 'companies'}
        </span>
      </div>

      <div className="ab-feed-grid">
        <div className="ab-cards-stack">
          {filtered.map((company) => {
            const rating = employeeRatingByCompany[company.id];
            const projectCount = projectCountByCompany[company.id] ?? 0;
            const isFollowing = !!followed[company.id];
            const isHigh = (rating?.avg ?? 0) >= 4.5;

            return (
              <article key={company.id} className="ab-company-card">
                <div className="ab-card-top">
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
                          <span
                            className={`ab-star-badge ${!isHigh ? 'is-amber' : ''}`}
                          >
                            ★ {rating.avg.toFixed(1)}
                          </span>
                          <span className="ab-rating-count">
                            ({rating.count} verified reviews)
                          </span>
                        </div>
                      )}
                      <div className="ab-card-subtitle">
                        {company.focus} | {company.country}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`ab-follow-btn ${isFollowing ? 'is-following' : ''}`}
                    onClick={() => toggleFollow(company.id)}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                </div>

                <div className="ab-rated-for">
                  <div className="ab-rated-tag">
                    <span>★</span> HIGHLY RATED FOR
                  </div>
                  <div className="ab-rated-text">{company.focus}</div>
                </div>

                <div className="ab-insight-bar">
                  <span>To view project &amp; engineering insights</span>
                  <Link href={`/company/${company.id}`}>View company →</Link>
                </div>

                <div className="ab-card-metrics">
                  <Link href={`/reviews/employee/${company.id}`} className="ab-metric-item">
                    <span className="ab-metric-val">{rating?.count ?? 0}</span>
                    <span className="ab-metric-label">Reviews</span>
                  </Link>
                  <Link href={`/company/${company.id}`} className="ab-metric-item">
                    <span className="ab-metric-val">{projectCount}</span>
                    <span className="ab-metric-label">Projects</span>
                  </Link>
                  <Link
                    href={`/projects?country=${encodeURIComponent(company.country === 'United States' ? 'USA' : company.country)}`}
                    className="ab-metric-item"
                  >
                    <span className="ab-metric-val">{company.country}</span>
                    <span className="ab-metric-label">Headquarters</span>
                  </Link>
                  <Link href={`/company/${company.id}`} className="ab-metric-item">
                    <span className="ab-metric-val">{company.region}</span>
                    <span className="ab-metric-label">Region</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Right Rail */}
        <aside className="ab-right-rail" aria-label="Company tools">
          <div className="ab-rail-card">
            <div className="ab-compare-visual">
              <div className="ab-compare-circle">
                <img src="/assets/logos/tata-projects.png" alt="Tata Projects" />
              </div>
              <span className="ab-compare-vs">Compare</span>
              <div className="ab-compare-circle">
                <img src="/assets/logos/larsen-toubro.svg" alt="Larsen & Toubro" />
              </div>
            </div>
            <h2 className="ab-rail-title">
              Side-by-side comparison to make informed project decisions
            </h2>
            <Link href="/compare" className="ab-rail-link">
              Compare companies →
            </Link>
          </div>

          <div className="ab-rail-card">
            <span className="ab-rate-pill" style={{ display: 'inline-block', marginBottom: 10 }}>
              CRCA 2027 · RATE NOW
            </span>
            <h2 className="ab-rail-title">
              Construction Review Choice Awards 2027
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--muted)', marginBottom: 12 }}>
              See the highest-rated global contractors and vote for your top engineering firms.
            </p>
            <Link href="/awards?year=2027" className="ab-rail-link">
              Explore Awards →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
