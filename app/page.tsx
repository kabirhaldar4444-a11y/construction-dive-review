import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icons';
import { TOTAL_REVIEWS, employeeRatingByCompany } from '@/lib/review-summaries';
import {
  PROJECT_COUNTRIES,
  companies,
  companyById,
  projectById,
  projects,
} from '@/lib/site-data';

export const metadata: Metadata = {
  title: {
    absolute: 'Construction Review — Companies, Projects & Reviews',
  },
};

export default function HomePage() {
  const coverProject = projectById['tata-semiconductor-dholera'];
  const coverCompany = companyById[coverProject.company];
  const featuredCompanies = companies.slice(0, 5);

  return (
    <div>
      {/* Hero Banner */}
      <section className="ab-home-banner">
        <div>
          <span className="ab-home-kicker">
            <Icon name="globe" />
            Global Construction Intelligence
          </span>
          <h1>Discover top construction companies, projects &amp; reviews</h1>
          <p>
            Explore verified project reviews, EPC contractor ratings, country-wise
            infrastructure pipelines, and the Construction Review Choice Awards.
          </p>
          <div className="ab-home-actions">
            <Link href="/companies" className="ab-btn-primary">
              Explore Companies
              <Icon name="arrow-right" />
            </Link>
            <Link href="/projects" className="ab-btn-secondary">
              Browse Projects
            </Link>
            <Link href="/awards?year=2027" className="ab-btn-secondary">
              <Icon name="award" />
              CRCA 2027 Awards
            </Link>
          </div>
        </div>

        <Link href={`/project/${coverProject.id}`} className="ab-home-spotlight">
          <img src={`/assets/${coverProject.image}`} alt={coverProject.alt} />
          <div className="ab-home-spotlight-body">
            <small>Featured Project Review</small>
            <h3>{coverProject.title}</h3>
            <p>
              {coverProject.place} · {coverCompany.name}
            </p>
          </div>
        </Link>
      </section>

      {/* Stats Strip */}
      <section className="ab-stats-strip" aria-label="Platform highlights">
        <div className="ab-stat-card">
          <span className="ab-stat-icon">
            <Icon name="building" />
          </span>
          <div>
            <strong>{companies.length} Companies</strong>
            <span>Global EPC &amp; Contractors</span>
          </div>
        </div>
        <div className="ab-stat-card">
          <span className="ab-stat-icon">
            <Icon name="layers" />
          </span>
          <div>
            <strong>{projects.length} Projects</strong>
            <span>Active &amp; Completed Builds</span>
          </div>
        </div>
        <div className="ab-stat-card">
          <span className="ab-stat-icon">
            <Icon name="star" />
          </span>
          <div>
            <strong>{TOTAL_REVIEWS} Reviews</strong>
            <span>Verified Reader &amp; Team Ratings</span>
          </div>
        </div>
        <div className="ab-stat-card">
          <span className="ab-stat-icon">
            <Icon name="pin" />
          </span>
          <div>
            <strong>{PROJECT_COUNTRIES.length} Countries</strong>
            <span>Worldwide Project Coverage</span>
          </div>
        </div>
      </section>

      {/* Main Feed + Right Rail */}
      <div className="ab-sort-bar">
        <h2 className="ab-page-title" style={{ fontSize: '1.25rem', margin: 0 }}>
          Popular companies
        </h2>
        <Link href="/companies" className="ab-rail-link">
          View all {companies.length} companies →
        </Link>
      </div>

      <div className="ab-feed-grid">
        <div className="ab-cards-stack">
          {featuredCompanies.map((company) => {
            const rating = employeeRatingByCompany[company.id];
            const companyProjects = projects.filter(
              (p) => p.company === company.id || p.subcontractor === company.id,
            ).length;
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
                  <Link href={`/company/${company.id}`} className="ab-follow-btn">
                    View
                  </Link>
                </div>

                <div className="ab-insight-bar">
                  <span>Explore engineering roles, projects &amp; reviews</span>
                  <Link href={`/company/${company.id}`}>View company →</Link>
                </div>

                <div className="ab-card-metrics">
                  <Link href={`/reviews/employee/${company.id}`} className="ab-metric-item">
                    <span className="ab-metric-val">{rating?.count ?? 0}</span>
                    <span className="ab-metric-label">Reviews</span>
                  </Link>
                  <Link href={`/company/${company.id}`} className="ab-metric-item">
                    <span className="ab-metric-val">{companyProjects}</span>
                    <span className="ab-metric-label">Projects</span>
                  </Link>
                  <Link href={`/company/${company.id}`} className="ab-metric-item">
                    <span className="ab-metric-val">{company.country}</span>
                    <span className="ab-metric-label">Country</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="ab-right-rail">
          <div className="ab-rail-card">
            <div className="ab-compare-visual">
              <div className="ab-compare-circle">
                <img src="/assets/logos/tata-projects.png" alt="Tata Projects" />
              </div>
              <span className="ab-compare-vs">Compare</span>
              <div className="ab-compare-circle">
                <img src="/assets/logos/bechtel.svg" alt="Bechtel" />
              </div>
            </div>
            <h2 className="ab-rail-title">
              Side-by-side comparison to make informed career &amp; project decisions
            </h2>
            <Link href="/compare" className="ab-rail-link">
              Compare companies →
            </Link>
          </div>

          <div className="ab-rail-card">
            <h2 className="ab-rail-title">Projects by Country</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
              {PROJECT_COUNTRIES.map((c) => (
                <Link
                  key={c.name}
                  href={`/projects?country=${encodeURIComponent(c.name)}`}
                  className="ab-filter-pill"
                >
                  {c.name} ({c.count})
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
