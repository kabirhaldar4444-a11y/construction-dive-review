'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  AWARD_REGION_ORDER,
  CONSTRUCTION_AWARDS_DIRECTORY,
  VERIFIED_AWARD_WINNERS,
  WINNER_CATEGORIES,
  type AwardDirectoryItem,
} from '@/lib/awards-data';
import { companyById } from '@/lib/site-data';
import { Icon } from './Icons';

type AwardsTab = 'directory' | 'winners';

export function AwardsView() {
  const searchParams = useSearchParams();
  const initialTab: AwardsTab =
    searchParams.get('tab') === 'winners' || searchParams.get('year')
      ? 'winners'
      : 'directory';

  const [activeTab, setActiveTab] = useState<AwardsTab>(initialTab);

  // Tab A state: Directory by Country & Region
  const [regionFilter, setRegionFilter] = useState<string>('All');
  const [dirSearch, setDirSearch] = useState<string>('');

  // Tab B state: Verified Winners (2023-2026)
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [winnerSearch, setWinnerSearch] = useState<string>('');

  const regionCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of CONSTRUCTION_AWARDS_DIRECTORY) {
      map.set(item.region, (map.get(item.region) ?? 0) + 1);
    }
    const ordered: { region: string; count: number }[] = [];
    for (const r of AWARD_REGION_ORDER) {
      const c = map.get(r);
      if (c) ordered.push({ region: r, count: c });
    }
    for (const [r, c] of map.entries()) {
      if (!ordered.some((x) => x.region === r)) ordered.push({ region: r, count: c });
    }
    return ordered;
  }, []);

  const filteredDirectory = useMemo(() => {
    const q = dirSearch.trim().toLowerCase();
    return CONSTRUCTION_AWARDS_DIRECTORY.filter((item) => {
      if (regionFilter !== 'All' && item.region !== regionFilter) return false;
      if (
        q &&
        !`${item.name} ${item.region} ${item.deadline} ${item.awardingDate}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [regionFilter, dirSearch]);

  const groupedDirectory = useMemo(() => {
    const groups = new Map<string, AwardDirectoryItem[]>();
    for (const item of filteredDirectory) {
      const list = groups.get(item.region) ?? [];
      list.push(item);
      groups.set(item.region, list);
    }
    const ordered: [string, AwardDirectoryItem[]][] = [];
    for (const r of AWARD_REGION_ORDER) {
      const list = groups.get(r);
      if (list && list.length > 0) ordered.push([r, list]);
    }
    for (const [r, list] of groups.entries()) {
      if (!ordered.some(([name]) => name === r)) ordered.push([r, list]);
    }
    return ordered;
  }, [filteredDirectory]);

  const filteredWinners = useMemo(() => {
    const q = winnerSearch.trim().toLowerCase();
    return VERIFIED_AWARD_WINNERS.filter((w) => {
      if (yearFilter !== 'All' && String(w.year) !== yearFilter) return false;
      if (categoryFilter !== 'All' && w.category !== categoryFilter) return false;
      if (
        q &&
        !`${w.title} ${w.contractor} ${w.awardBody} ${w.location} ${w.distinction} ${w.summary}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [yearFilter, categoryFilter, winnerSearch]);

  const winnersByYear = useMemo(() => {
    const years = [2026, 2025, 2024, 2023] as const;
    return years
      .map((yr) => ({
        year: yr,
        items: filteredWinners.filter((w) => w.year === yr),
      }))
      .filter((g) => g.items.length > 0);
  }, [filteredWinners]);

  return (
    <div className="wrap page-shell">
      <section className="ab-awards-hero">
        <div>
          <span className="ab-awards-badge">
            <Icon name="award" />
            GLOBAL &amp; INDIAN CONSTRUCTION AWARDS
          </span>
          <h1>Construction &amp; Architecture Awards</h1>
          <p>
            Explore {CONSTRUCTION_AWARDS_DIRECTORY.length} international &amp; regional award programs
            with direct entry deadlines, plus verified 2023–2026 winners from ENR, IABSE, FIDIC,
            CIDC Vishwakarma, Construction Week India, IRF, and AGC.
          </p>
        </div>
        <Link href="/reviews" className="ab-btn-primary" style={{ background: '#0070F3' }}>
          Rate Contractors
          <Icon name="arrow-right" />
        </Link>
      </section>

      {/* Primary Two Tabs */}
      <div className="gcr-filter-tabs" role="tablist" aria-label="Awards sections" style={{ marginTop: 18 }}>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'directory'}
          className={`gcr-tab-btn ${activeTab === 'directory' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('directory')}
        >
          Awards by Country &amp; Region ({CONSTRUCTION_AWARDS_DIRECTORY.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'winners'}
          className={`gcr-tab-btn ${activeTab === 'winners' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('winners')}
        >
          Verified Winners by Year (2023–2026) ({VERIFIED_AWARD_WINNERS.length})
        </button>
      </div>

      {activeTab === 'directory' ? (
        <section aria-label="Awards directory by country and region">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 14 }}>
            <input
              type="search"
              value={dirSearch}
              onChange={(e) => setDirSearch(e.target.value)}
              placeholder="Search award program, country, or month..."
              aria-label="Search awards directory"
              style={{
                flex: '1 1 280px',
                maxWidth: 420,
                padding: '10px 14px',
                borderRadius: 9999,
                border: '1px solid var(--gcr-border)',
                background: '#FFFFFF',
                fontSize: '0.9rem',
              }}
            />
            <span style={{ fontSize: '0.85rem', color: 'var(--gcr-muted)', fontWeight: 600 }}>
              Showing {filteredDirectory.length} of {CONSTRUCTION_AWARDS_DIRECTORY.length} awards
            </span>
          </div>

          <div className="gcr-filter-tabs" role="group" aria-label="Filter by country or region">
            <button
              type="button"
              className={`ab-filter-pill ${regionFilter === 'All' ? 'is-active' : ''}`}
              onClick={() => setRegionFilter('All')}
            >
              All Regions ({CONSTRUCTION_AWARDS_DIRECTORY.length})
            </button>
            {regionCounts.map(({ region, count }) => (
              <button
                key={region}
                type="button"
                className={`ab-filter-pill ${regionFilter === region ? 'is-active' : ''}`}
                onClick={() => setRegionFilter(region)}
              >
                {region} ({count})
              </button>
            ))}
          </div>

          {groupedDirectory.length === 0 ? (
            <div className="ab-card-panel" style={{ textAlign: 'center', padding: 32 }}>
              <p style={{ color: 'var(--gcr-muted)' }}>No awards matched your search filter.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {groupedDirectory.map(([region, items]) => (
                <section key={region} aria-label={`${region} awards`}>
                  <div className="gcr-section-head" style={{ marginBottom: 12 }}>
                    <h2 style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--gcr-navy)' }}>
                      {region}{' '}
                      <span style={{ color: 'var(--gcr-blue)', fontSize: '0.95rem' }}>
                        ({items.length})
                      </span>
                    </h2>
                  </div>

                  <div className="gcr-company-grid">
                    {items.map((award) => (
                      <article
                        key={`${award.region}-${award.name}`}
                        className="gcr-company-card"
                        style={{ justifyContent: 'space-between' }}
                      >
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                            <span className="gcr-badge-blue">{award.region}</span>
                            <span style={{ fontSize: '0.72rem', color: 'var(--gcr-muted)', fontWeight: 600 }}>
                              Official Program
                            </span>
                          </div>
                          <h3 style={{ fontSize: '0.98rem', fontWeight: 700, lineHeight: 1.32 }}>
                            <a
                              href={award.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: 'var(--gcr-navy)', textDecoration: 'none' }}
                            >
                              {award.name} ↗
                            </a>
                          </h3>
                        </div>

                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: 8,
                            paddingTop: 10,
                            borderTop: '1px solid #F1F5F9',
                            fontSize: '0.78rem',
                          }}
                        >
                          <div>
                            <div style={{ color: 'var(--gcr-muted)', fontWeight: 600 }}>Entry Deadline</div>
                            <div style={{ color: 'var(--gcr-navy)', fontWeight: 700 }}>{award.deadline}</div>
                          </div>
                          <div>
                            <div style={{ color: 'var(--gcr-muted)', fontWeight: 600 }}>Awarding Date</div>
                            <div style={{ color: 'var(--gcr-navy)', fontWeight: 700 }}>{award.awardingDate}</div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section aria-label="Verified award winners 2023 to 2026">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 14 }}>
            <input
              type="search"
              value={winnerSearch}
              onChange={(e) => setWinnerSearch(e.target.value)}
              placeholder="Search winning project, contractor, or award body..."
              aria-label="Search verified winners"
              style={{
                flex: '1 1 280px',
                maxWidth: 420,
                padding: '10px 14px',
                borderRadius: 9999,
                border: '1px solid var(--gcr-border)',
                background: '#FFFFFF',
                fontSize: '0.9rem',
              }}
            />
            <span style={{ fontSize: '0.85rem', color: 'var(--gcr-muted)', fontWeight: 600 }}>
              Showing {filteredWinners.length} verified honors
            </span>
          </div>

          <div className="gcr-filter-tabs" role="group" aria-label="Filter by year">
            {['All', '2026', '2025', '2024', '2023'].map((yr) => (
              <button
                key={yr}
                type="button"
                className={`ab-filter-pill ${yearFilter === yr ? 'is-active' : ''}`}
                onClick={() => setYearFilter(yr)}
              >
                {yr === 'All' ? 'All Years (2023–2026)' : yr}
              </button>
            ))}
          </div>

          <div className="gcr-filter-tabs" role="group" aria-label="Filter by category">
            <button
              type="button"
              className={`ab-filter-pill ${categoryFilter === 'All' ? 'is-active' : ''}`}
              onClick={() => setCategoryFilter('All')}
            >
              All Categories
            </button>
            {WINNER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`ab-filter-pill ${categoryFilter === cat ? 'is-active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {winnersByYear.length === 0 ? (
            <div className="ab-card-panel" style={{ textAlign: 'center', padding: 32 }}>
              <p style={{ color: 'var(--gcr-muted)' }}>No verified winners matched your filters.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {winnersByYear.map(({ year, items }) => (
                <section key={year} aria-label={`${year} award winners`}>
                  <div className="gcr-section-head" style={{ marginBottom: 12 }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--gcr-navy)' }}>
                      {year} <span>Award Winners</span>
                    </h2>
                  </div>

                  <div className="ab-award-grid">
                    {items.map((w) => {
                      const coveredCompany = w.companyId ? companyById[w.companyId] : null;
                      return (
                        <article key={w.id} className="ab-award-card" style={{ justifyContent: 'space-between' }}>
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                              <span className="ab-award-rank">{w.distinction}</span>
                              <span style={{ fontSize: '0.74rem', color: 'var(--gcr-blue)', fontWeight: 700 }}>
                                {w.awardBody}
                              </span>
                            </div>

                            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--gcr-navy)', lineHeight: 1.28, marginBottom: 6 }}>
                              {w.title}
                            </h3>

                            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#334155', marginBottom: 4 }}>
                              {w.contractor}
                            </div>

                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.78rem', color: 'var(--gcr-muted)', marginBottom: 10 }}>
                              <Icon name="pin" />
                              <span>{w.location} · {w.category}</span>
                            </div>

                            <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.5 }}>
                              {w.summary}
                            </p>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', paddingTop: 12, marginTop: 12, borderTop: '1px solid #F1F5F9' }}>
                            {coveredCompany ? (
                              <Link href={`/company/${coveredCompany.id}`} className="ab-rail-link" style={{ fontSize: '0.82rem' }}>
                                View {coveredCompany.short} profile →
                              </Link>
                            ) : (
                              <span style={{ fontSize: '0.76rem', color: 'var(--gcr-muted)' }}>{w.category}</span>
                            )}
                            <a
                              href={w.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--gcr-blue)' }}
                            >
                              Official source ↗
                            </a>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
