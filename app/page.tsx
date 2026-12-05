import type { Metadata } from 'next';
import Link from 'next/link';
import { CompanyTile } from '@/components/CompanyTile';
import { HomeReviewsSection } from '@/components/HomeReviewsSection';
import { Icon } from '@/components/Icons';
import { SectionHead } from '@/components/SectionHead';
import { companies, formatDate, projectById, stories } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'The Construction Brief | Span Review',
};

export default function HomePage() {
  const coverProject = projectById['atal-setu'];

  return (
    <>
      <div className="edition-heading">
        <div>
          <p className="eyebrow">
            <i />
            Global edition
          </p>
          <h1>The Construction Brief</h1>
        </div>
        <div className="edition-date">
          <Icon name="calendar" />
          <time dateTime="2026-12-04">Friday, 4 December 2026</time>
        </div>
      </div>

      <div className="front-page">
        <article className="cover">
          <img
            className="cover-photo"
            src={`/assets/${coverProject.image}`}
            alt={coverProject.alt}
            fetchPriority="high"
          />
          <div className="cover-shade" />
          <div className="cover-flag">
            <span />
            Featured review
          </div>
          <div className="cover-copy">
            <div className="cover-meta">
              <Icon name="pin" />
              Mumbai, India
              <span> / </span>
              Larsen &amp; Toubro
            </div>
            <h2>
              <Link href="/project/atal-setu">
                Atal Setu, India’s
                <br />
                longest sea bridge
              </Link>
            </h2>
            <p>Inside the engineering of Mumbai’s 21.8 km harbour crossing.</p>
            <Link className="cover-btn" href="/project/atal-setu">
              <Icon name="book" />
              Read project review
            </Link>
          </div>
        </article>

        <aside className="wire">
          <div className="wire-heading">
            <span className="wire-emblem">
              <Icon name="radio" />
            </span>
            <h2>The Newswire</h2>
          </div>
          <div className="wire-items">
            {stories.slice(0, 3).map((story) => (
              <article key={story.id} className="wire-row">
                <div className="wire-meta">
                  <span className="tag">{story.tag}</span>
                  <time dateTime={story.date}>{formatDate(story.date)}</time>
                </div>
                <h3>
                  <Link href={`/story/${story.id}`}>{story.title}</Link>
                </h3>
              </article>
            ))}
          </div>
          <Link className="wire-all" href="/news">
            <Icon name="article" />
            All news &amp; plans
          </Link>
        </aside>
      </div>

      <HomeReviewsSection />

      <section className="directory-strip">
        <SectionHead
          title="Companies in focus"
          href="/companies"
          label="Company directory"
        />
        <div className="company-tiles">
          {companies.map((company) => (
            <CompanyTile key={company.id} company={company} />
          ))}
        </div>
      </section>
    </>
  );
}
