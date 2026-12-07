import type { Metadata } from 'next';
import Link from 'next/link';
import { HomeReviewsSection } from '@/components/HomeReviewsSection';
import { Icon } from '@/components/Icons';
import { NewsletterBanner } from '@/components/NewsletterBanner';
import { TOTAL_REVIEWS, customerRatingByProject } from '@/lib/review-summaries';
import {
  REGIONS,
  companies,
  companyById,
  formatDate,
  projectById,
  projects,
  stories,
} from '@/lib/site-data';

export const metadata: Metadata = {
  title: {
    absolute: 'The Construction Brief | Construction Review',
  },
};

export default function HomePage() {
  const coverProject = projectById['tata-semiconductor-dholera'];
  const coverCompany = companyById[coverProject.company];
  const coverSubcontractor = coverProject.subcontractor
    ? companyById[coverProject.subcontractor]
    : null;
  const coverRating = customerRatingByProject[coverProject.id];
  const regionCount = REGIONS.length - 1;

  return (
    <>
      <section className="hero-band">
        <img
          className="hero-bg-photo"
          src={`/assets/${coverProject.image}`}
          alt={coverProject.alt}
          fetchPriority="high"
        />
        <div className="hero-bg-scrim" aria-hidden="true" />

        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="hero-pill">
              <span className="hero-pill-dot" aria-hidden="true" />
              Global Construction Insights
              <span className="hero-pill-dot" aria-hidden="true" />
            </span>

            <h1>
              The Construction
              <br />
              <span className="hero-accent">Brief</span>
            </h1>

            <p className="hero-deck">
              Real projects. Trusted reviews. Industry insights from around the
              world.
            </p>

            <div className="hero-date">
              <Icon name="calendar" />
              <time dateTime="2026-12-04">Friday, 4 December 2026</time>
            </div>

            <article className="hero-feature-glass">
              <div className="hero-feature-top">
                <span className="hero-feature-tag">
                  <span aria-hidden="true" />
                  Featured Review
                </span>
                <div className="hero-feature-specs">
                  <span className="hero-spec-pill">₹91,000 Cr Investment</span>
                  <span className="hero-spec-pill">50,000 Wafers/Mo</span>
                  <span className="hero-spec-pill">Target: Aug 2027</span>
                  {coverRating && (
                    <span className="hero-spec-pill is-rating">
                      <span aria-hidden="true">★</span>{' '}
                      {coverRating.avg.toFixed(1)}/5 Rating
                    </span>
                  )}
                </div>
              </div>
              <h2>
                <Link href={`/project/${coverProject.id}`}>
                  {coverProject.title}
                </Link>
              </h2>
              <div className="hero-photo-meta">
                <Icon name="pin" />
                <span>
                  {coverProject.place} · Contractor:{' '}
                  <strong>{coverCompany.name}</strong>
                  {coverSubcontractor && (
                    <>
                      {' '}
                      · Subcontractor: <strong>{coverSubcontractor.name}</strong>
                    </>
                  )}
                </span>
              </div>
            </article>

            <div className="hero-actions">
              <Link className="btn-primary" href="/projects">
                Explore Projects
                <Icon name="arrow-right" />
              </Link>
              <Link
                className="btn-glass"
                href={`/project/${coverProject.id}#project-facts`}
              >
                <Icon name="layers" />
                About This Project
              </Link>
              <Link className="btn-white" href={`/project/${coverProject.id}`}>
                <Icon name="book" />
                Read Featured Review
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <aside className="hero-stats-card" aria-label="Journal coverage stats">
              <div className="hero-stat-row">
                <span className="hero-stat-icon is-orange">
                  <Icon name="building" />
                </span>
                <div>
                  <b>{projects.length}</b>
                  <small>Projects Reviewed</small>
                </div>
              </div>
              <div className="hero-stat-row">
                <span className="hero-stat-icon is-teal">
                  <Icon name="users" />
                </span>
                <div>
                  <b>{companies.length}</b>
                  <small>Global Companies</small>
                </div>
              </div>
              <div className="hero-stat-row">
                <span className="hero-stat-icon is-sage">
                  <Icon name="globe" />
                </span>
                <div>
                  <b>{regionCount}</b>
                  <small>World Regions</small>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <div className="wrap trust-strip-wrap">
        <div className="trust-strip">
          <div className="trust-item">
            <span className="trust-badge teal">
              <Icon name="globe" />
            </span>
            <div>
              <small>Global Reach</small>
              <b>{regionCount} World Regions</b>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-badge orange">
              <Icon name="star" />
            </span>
            <div>
              <small>Trusted Reviews</small>
              <b>{TOTAL_REVIEWS} Reader Reviews</b>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-badge sage">
              <Icon name="building" />
            </span>
            <div>
              <small>Industry Partners</small>
              <b>{companies.length} Leading Builders</b>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-badge sand">
              <Icon name="shield" />
            </span>
            <div>
              <small>Expert Insights</small>
              <b>100% Engineering Focus</b>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <HomeReviewsSection />

        <section className="home-section" aria-labelledby="companies-focus-heading">
          <div className="companies-showcase">
            <div className="showcase-photo">
              <img
                src="/assets/new-terminal-one-jfk.jpg"
                alt="New Terminal One construction at JFK representing major international contractors"
                loading="lazy"
              />
              <span className="showcase-photo-accent" aria-hidden="true" />
            </div>

            <div className="showcase-copy">
              <p className="eyebrow">
                <i />
                Companies in focus
              </p>
              <h2 id="companies-focus-heading">
                Leading Companies Building a Better Tomorrow
              </h2>
              <p className="showcase-deck">
                Discover top global construction firms driving engineering
                innovation, delivery packages, and civil excellence.
              </p>
              <Link className="btn-primary" href="/companies">
                Explore Companies
                <Icon name="arrow-right" />
              </Link>
            </div>

            <div className="company-mini-grid">
              {companies.map((company) => (
                <Link
                  key={company.id}
                  href={`/company/${company.id}`}
                  className="company-mini-card"
                >
                  <span className="company-logo-box">
                    <img
                      className="company-logo-img"
                      src={company.logo}
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  <b>{company.short}</b>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section" aria-labelledby="news-insights-heading">
          <div className="news-spotlight-layout">
            <div className="news-spotlight-intro">
              <p className="eyebrow">
                <i />
                Latest news &amp; insights
              </p>
              <h2 id="news-insights-heading">Stay Informed</h2>
              <p className="intro-copy">
                Get the latest contract awards, construction milestones, and
                forward plans from the companies we cover.
              </p>
              <Link className="section-link" href="/news">
                View All News
                <Icon name="arrow-right" />
              </Link>
            </div>

            <div className="news-spotlight-grid">
              {stories.slice(0, 3).map((story) => {
                const linkedProject = projectById[story.project];
                return (
                  <article key={story.id} className="news-spot-card">
                    <div className="news-spot-thumb">
                      {linkedProject && (
                        <Link
                          href={`/story/${story.id}`}
                          tabIndex={-1}
                          aria-hidden="true"
                        >
                          <img
                            src={`/assets/${linkedProject.image}`}
                            alt=""
                            loading="lazy"
                          />
                        </Link>
                      )}
                    </div>
                    <div className="news-spot-body">
                      <span className="news-date-pill">
                        <Icon name="calendar" />
                        <time dateTime={story.date}>{formatDate(story.date)}</time>
                      </span>
                      <h3>
                        <Link href={`/story/${story.id}`}>{story.title}</Link>
                      </h3>
                      <div className="news-spot-foot">
                        <span className="news-tag-pill">{story.tag}</span>
                        <Link
                          className="card-read-link"
                          href={`/story/${story.id}`}
                        >
                          Read More
                          <Icon name="arrow-right" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <NewsletterBanner />
      </div>
    </>
  );
}
