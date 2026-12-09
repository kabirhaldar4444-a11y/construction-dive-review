import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icons';
import { TEAM_MEMBERS } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Our Team',
};

export default function TeamPage() {
  return (
    <div>
      <div className="ab-page-head">
        <h1 className="ab-page-title">Our Team</h1>
        <p className="ab-page-sub">
          The editors, infrastructure analysts, and researchers behind Construction Review.
        </p>
      </div>

      <div className="ab-team-grid" style={{ marginBottom: 24 }}>
        {TEAM_MEMBERS.map((member) => (
          <article key={member.id} className="ab-team-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="ab-avatar" style={{ background: member.accent }}>
                {member.initials}
              </div>
              <div>
                <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{member.name}</h2>
                <div style={{ fontSize: '0.84rem', color: 'var(--ab-blue)', fontWeight: 600 }}>
                  {member.role}
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.8rem', color: 'var(--muted)', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <span>{member.department}</span>
              <span>·</span>
              <span>{member.location}</span>
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--ink)', lineHeight: 1.55 }}>
              {member.bio}
            </p>
          </article>
        ))}
      </div>

      <div className="ab-card-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h2 style={{ fontSize: '1.08rem', marginBottom: 4 }}>Want to reach our editorial team?</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>
            Share project updates, contractor corrections, or review inquiries directly with our desk.
          </p>
        </div>
        <Link href="/email-us" className="ab-btn-primary">
          <Icon name="mail" />
          Email Us
        </Link>
      </div>
    </div>
  );
}

