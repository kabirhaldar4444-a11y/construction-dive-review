'use client';

import React from 'react';
import Link from 'next/link';
import { GcrHomeDirectory } from '@/components/GcrHomeDirectory';
import { Icon } from '@/components/Icons';
import { NewsletterBanner } from '@/components/NewsletterBanner';
import {
  companyById,
  formatDate,
  projectById,
  projects,
  stories,
} from '@/lib/site-data';

const PARTNER_SPONSORS = [
  'tata-projects',
  'larsen-toubro',
  'afcons',
  'bouygues',
  'vinci',
  'bechtel',
  'clark',
];

const SIDEBAR_PROJECT_IDS = [
  'tata-semiconductor-dholera',
  'vadhavan-breakwater-afcons',
  'zojila-tunnel-meil',
  'ganga-expressway-irb',
  'fehmarnbelt-tunnel',
];

const POPULAR_PROJECT_IDS = [
  'tata-semiconductor-dholera',
  'vadhavan-port-development',
  'zojila-tunnel-meil',
  'brenner-base-tunnel',
];

export function GcrHomeView() {
  const heroProject = projectById['central-kowloon-bypass'];
  const heroCompany = companyById[heroProject.company];

  const miniTop = projectById['tata-semiconductor-dholera'];
  const miniBottom = projectById['zojila-tunnel-meil'];

  const sidebarProjects = SIDEBAR_PROJECT_IDS.map((id) => projectById[id]).filter(Boolean);
  const latestStories = [...stories]
    .sort((a, b) => {
      const aClark = a.company === 'clark' ? 1 : 0;
      const bClark = b.company === 'clark' ? 1 : 0;
      if (aClark !== bClark) return bClark - aClark;
      return b.date.localeCompare(a.date);
    })
    .slice(0, 6);
  const popularProjects = POPULAR_PROJECT_IDS.map((id) => projectById[id]).filter(Boolean);

  return (
    <div>
      {/* Sponsor / Featured Contractors Strip */}
      <div className="gcr-sponsor-strip" aria-label="Featured EPC contractors">
        {PARTNER_SPONSORS.map((id) => {
          const c = companyById[id];
          if (!c) return null;
          return (
            <Link key={c.id} href={`/company/${c.id}`} className="gcr-sponsor-item" title={c.name}>
              <img src={c.logo} alt={c.name} />
            </Link>
          );
        })}
      </div>

      {/* Hero Bento Grid */}
      <section className="gcr-bento-grid" aria-label="Featured construction stories">
        {/* Left: Large Featured Card */}
        <article className="gcr-hero-card">
          <img src={`/assets/${heroProject.image}`} alt={heroProject.alt} />
          <div className="gcr-hero-overlay">
            <span className="gcr-badge-blue">NEWS · {heroProject.sector}</span>
            <h1 className="gcr-hero-title">
              <Link href={`/project/${heroProject.id}`}>
                {heroCompany.short} completes €1.39bn Kowloon Bay Tunnel in Hong Kong
              </Link>
            </h1>
            <p className="gcr-hero-deck">{heroProject.deck}</p>
            <Link href={`/project/${heroProject.id}`} className="gcr-hero-cta">
              Read Full Article <Icon name="arrow-right" />
            </Link>
            <div className="gcr-hero-meta">
              <span>
                <Icon name="calendar" />
                Dec 5, 2026
              </span>
              <span>
                <Icon name="pin" />
                {heroProject.place}
              </span>
            </div>
          </div>
        </article>

        {/* Middle: 2 Stacked Cards */}
        <div className="gcr-stack-col">
          <article className="gcr-mini-card">
            <Link href={`/project/${miniTop.id}`} className="gcr-mini-thumb">
              <img src={`/assets/${miniTop.image}`} alt={miniTop.alt} />
              <span className="gcr-badge-blue">INDIA EPC</span>
            </Link>
            <div className="gcr-mini-body">
              <div>
                <h2 className="gcr-mini-title">
                  <Link href={`/project/${miniTop.id}`}>{miniTop.title}</Link>
                </h2>
                <div className="gcr-mini-sub">
                  {companyById[miniTop.company].short} · Sub: {companyById[miniTop.subcontractor!].short}
                </div>
              </div>
              <Link
                href={`/project/${miniTop.id}`}
                className="gcr-circle-arrow"
                aria-label={`Read ${miniTop.title}`}
              >
                <Icon name="arrow-right" />
              </Link>
            </div>
          </article>

          <article className="gcr-mini-card">
            <Link href={`/project/${miniBottom.id}`} className="gcr-mini-thumb">
              <img src={`/assets/${miniBottom.image}`} alt={miniBottom.alt} />
              <span className="gcr-badge-blue">BREAKTHROUGH</span>
            </Link>
            <div className="gcr-mini-body">
              <div>
                <h2 className="gcr-mini-title">
                  <Link href={`/project/${miniBottom.id}`}>{miniBottom.title}</Link>
                </h2>
                <div className="gcr-mini-sub">
                  {companyById[miniBottom.company].short} · Sub: {companyById[miniBottom.subcontractor!].short}
                </div>
              </div>
              <Link
                href={`/project/${miniBottom.id}`}
                className="gcr-circle-arrow"
                aria-label={`Read ${miniBottom.title}`}
              >
                <Icon name="arrow-right" />
              </Link>
            </div>
          </article>
        </div>

        {/* Right: Dark Navy Ongoing Projects Sidebar */}
        <aside className="gcr-jobs-widget" aria-label="Ongoing construction projects">
          <div>
            <div className="gcr-jobs-head">
              <span className="gcr-jobs-icon">
                <Icon name="layers" />
              </span>
              <div>
                <h2>Ongoing Projects</h2>
                <p>Live Indian &amp; global EPC builds</p>
              </div>
            </div>

            <div className="gcr-jobs-list">
              {sidebarProjects.map((proj) => {
                const comp = companyById[proj.company];
                const sub = proj.subcontractor ? companyById[proj.subcontractor] : null;
                return (
                  <Link key={proj.id} href={`/project/${proj.id}`} className="gcr-job-row">
                    <div style={{ minWidth: 0 }}>
                      <div className="gcr-job-row-title">{proj.title}</div>
                      <div className="gcr-job-row-sub">
                        {comp.short}
                        {sub ? ` · Sub: ${sub.short}` : ''}
                      </div>
                    </div>
                    <Icon name="arrow-right" />
                  </Link>
                );
              })}
            </div>
          </div>

          <Link href="/projects" className="gcr-jobs-cta">
            View All {projects.length} Projects <Icon name="arrow-right" />
          </Link>
        </aside>
      </section>

      {/* Lower Split: Latest News (3-column grid) + Most Popular */}
      <section className="gcr-lower-split" aria-labelledby="latest-news-heading">
        <div>
          <div className="gcr-section-head">
            <h2 id="latest-news-heading" className="gcr-section-title">
              Latest <span>News</span>
            </h2>
            <Link href="/news" className="gcr-view-all">
              View All News <Icon name="arrow-right" />
            </Link>
          </div>

          <div className="gcr-news-grid">
            {latestStories.map((story) => {
              const proj = projectById[story.project];
              const comp = companyById[story.company];
              return (
                <article key={story.id} className="gcr-news-card">
                  <Link href={`/story/${story.id}`} className="gcr-news-thumb">
                    <img
                      src={story.image || `/assets/${proj?.image || 'tata-semiconductor-dholera.jpg'}`}
                      alt={proj?.alt || story.title}
                    />
                    <span className="gcr-badge-blue">{story.type}</span>
                  </Link>
                  <div className="gcr-news-body">
                    <h3 className="gcr-news-title">
                      <Link href={`/story/${story.id}`}>{story.title}</Link>
                    </h3>
                    <div className="gcr-news-foot">
                      <span>
                        {formatDate(story.date)} · {comp.short}
                      </span>
                      <Link
                        href={`/story/${story.id}`}
                        className="gcr-circle-arrow"
                        aria-label={`Read ${story.title}`}
                      >
                        <Icon name="arrow-right" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Most Popular Sidebar */}
        <aside className="gcr-popular-card" aria-label="Most popular projects">
          <div className="gcr-popular-head">
            <span style={{ color: '#F97316', display: 'inline-flex' }}>
              <Icon name="bolt" />
            </span>
            <h2>Most popular</h2>
          </div>
          <div className="gcr-popular-list">
            {popularProjects.map((proj, idx) => (
              <Link key={proj.id} href={`/project/${proj.id}`} className="gcr-popular-item">
                <span className="gcr-pop-rank">{idx + 1}</span>
                <img
                  src={`/assets/${proj.image}`}
                  alt={proj.alt}
                  className="gcr-pop-thumb"
                />
                <span className="gcr-pop-title">{proj.title}</span>
              </Link>
            ))}
          </div>
        </aside>
      </section>

      {/* Interactive 36 Companies Directory (India + Global ENR Top 40) */}
      <GcrHomeDirectory />

      {/* Compact Global & Indian Construction Awards Spotlight */}
      <section className="gcr-directory-section" aria-labelledby="awards-spotlight-heading">
        <div className="gcr-section-head">
          <h2 id="awards-spotlight-heading" className="gcr-section-title">
            Global &amp; Indian <span>Construction Awards</span>
          </h2>
          <Link href="/awards" className="gcr-view-all">
            Explore All 300+ Awards <Icon name="arrow-right" />
          </Link>
        </div>

        <div className="gcr-company-grid">
          <Link href="/awards" className="gcr-company-card" style={{ textDecoration: 'none' }}>
            <span className="gcr-badge-blue" style={{ width: 'fit-content' }}>DIRECTORY · 20 REGIONS</span>
            <h3 className="gcr-company-name" style={{ fontSize: '1.05rem' }}>
              Awards by Country &amp; Region
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--gcr-muted)', lineHeight: 1.5 }}>
              Browse 300 international, US, UK, Middle East, Asia-Pacific, and European construction &amp; architecture awards with official entry deadlines.
            </p>
          </Link>

          <Link href="/awards?tab=winners" className="gcr-company-card" style={{ textDecoration: 'none' }}>
            <span className="gcr-badge-blue" style={{ width: 'fit-content' }}>2023–2026 HONORS</span>
            <h3 className="gcr-company-name" style={{ fontSize: '1.05rem' }}>
              Verified Winners (ENR, FIDIC, IABSE, CIDC)
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--gcr-muted)', lineHeight: 1.5 }}>
              Filter verified global and Indian award winners across Bridges &amp; Tunnels, Airports &amp; Ports, Rail &amp; Highways, and Safety Excellence.
            </p>
          </Link>

          <Link href="/news" className="gcr-company-card" style={{ textDecoration: 'none' }}>
            <span className="gcr-badge-blue" style={{ width: 'fit-content' }}>CLARK CONSTRUCTION NEWS</span>
            <h3 className="gcr-company-name" style={{ fontSize: '1.05rem' }}>
              Latest Contractor &amp; Project Dispatches
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--gcr-muted)', lineHeight: 1.5 }}>
              Read full Clark Construction news, stadium &amp; transit modernization updates, and Indian EPC dispatches sorted newest-first.
            </p>
          </Link>
        </div>
      </section>

      {/* Newsletter Subscribe */}
      <div id="subscribe" style={{ marginTop: 32 }}>
        <NewsletterBanner />
      </div>
    </div>
  );
}

