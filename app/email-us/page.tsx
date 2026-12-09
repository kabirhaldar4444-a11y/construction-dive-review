import type { Metadata } from 'next';
import Link from 'next/link';
import { EmailUsForm } from '@/components/EmailUsForm';

export const metadata: Metadata = {
  title: 'Email Us',
};

export default function EmailUsPage() {
  return (
    <div>
      <div className="ab-page-head">
        <h1 className="ab-page-title">Email Us</h1>
        <p className="ab-page-sub">
          Contact our editorial, awards, and review moderation teams.
        </p>
      </div>

      <div className="ab-contact-grid">
        <EmailUsForm />

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="ab-card-panel">
            <h2 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: 8 }}>
              Editorial &amp; Corrections Desk
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.55, marginBottom: 8 }}>
              Submit verified project milestones, EPC joint-venture updates, or factual corrections.
            </p>
            <a href="mailto:editorial@constructionreview.org" className="ab-rail-link">
              editorial@constructionreview.org
            </a>
          </div>

          <div className="ab-card-panel">
            <h2 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: 8 }}>
              Awards &amp; Grievances
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.55, marginBottom: 8 }}>
              Questions about CRCA 2027 eligibility or review moderation policies?
            </p>
            <a href="mailto:awards@constructionreview.org" className="ab-rail-link">
              awards@constructionreview.org
            </a>
          </div>

          <div className="ab-card-panel">
            <h2 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: 8 }}>
              Meet the People Behind the Desk
            </h2>
            <Link href="/team" className="ab-rail-link">
              View Our Team →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

