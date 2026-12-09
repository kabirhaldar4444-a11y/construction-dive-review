import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
};

export default function AboutPage() {
  return (
    <div>
      <div className="ab-page-head">
        <h1 className="ab-page-title">About Us</h1>
        <p className="ab-page-sub">
          How Construction Review evaluates mega-projects, attributes EPC roles, and publishes verified industry insights.
        </p>
      </div>

      <div className="about-grid" style={{ marginBottom: 24 }}>
        <article className="ab-card-panel">
          <span className="about-card-num">01</span>
          <h2 style={{ margin: '8px 0' }}>Start with the engineering decision</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.6 }}>
            Each review looks at a specific constraint, the design or construction choice it led to, and the consequences for delivery or operation. Our assessments explain the reasoning behind every judgement.
          </p>
        </article>
        <article className="ab-card-panel">
          <span className="about-card-num">02</span>
          <h2 style={{ margin: '8px 0' }}>Identify each company’s role</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.6 }}>
            Major projects involve clients, designers, joint ventures and many contractors. Company profiles identify the exact package or responsibility held by the firm in focus.
          </p>
        </article>
        <article className="ab-card-panel">
          <span className="about-card-num">03</span>
          <h2 style={{ margin: '8px 0' }}>Keep the record dated</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.6 }}>
            News and plans carry the date of the announcement. Forecasts are attributed to the company or project owner so readers can track progress over time.
          </p>
        </article>
      </div>

      <div className="ab-card-panel" id="privacy" style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: '1.1rem', marginBottom: 8 }}>Privacy &amp; Verification</h2>
        <p style={{ color: 'var(--muted)', lineHeight: 1.6 }}>
          Reader and employee reviews are moderated for factual project relevance. We never publish personal contact details of contributors.
        </p>
      </div>

      <div className="ab-card-panel" id="terms">
        <h2 style={{ fontSize: '1.1rem', marginBottom: 8 }}>Terms of Use</h2>
        <p style={{ color: 'var(--muted)', lineHeight: 1.6, marginBottom: 12 }}>
          All project specifications, ratings, and award rankings are provided for informational and benchmarking purposes. For corrections or grievances, please reach out to our editorial desk.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link href="/team" className="ab-btn-secondary">
            Meet Our Team
          </Link>
          <Link href="/email-us" className="ab-btn-primary">
            Email Us
          </Link>
        </div>
      </div>
    </div>
  );
}
