'use client';

import React, { useState } from 'react';
import { Icon } from './Icons';

export function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="home-section" aria-label="Briefing subscription">
      <div className="newsletter-banner">
        <svg
          className="newsletter-waves"
          viewBox="0 0 240 200"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-20 40C50 10 110 80 180 30M-20 80C60 45 120 120 200 65M-20 120C70 85 130 155 210 105M-20 160C80 130 140 190 220 145"
            stroke="#F67E04"
            strokeWidth="2"
          />
        </svg>

        <div className="newsletter-copy">
          <h2>
            Building <span>a Stronger, Smarter</span> Future
          </h2>
          <p>
            Stay connected for the latest construction news, project reviews,
            and global industry insights.
          </p>
        </div>

        {submitted ? (
          <div
            role="status"
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(255,255,255,0.96)',
              color: '#1C3534',
              padding: '12px 22px',
              borderRadius: '9999px',
              fontWeight: 700,
              boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
            }}
          >
            <Icon name="check" />
            <span>You’re subscribed to The Construction Brief.</span>
          </div>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <Icon name="mail" />
            <input
              type="email"
              required
              aria-label="Email address"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              Subscribe
              <Icon name="arrow-right" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

