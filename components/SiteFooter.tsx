import React from 'react';
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap foot-inner">
        <div className="foot-brand-group">
          <Link className="foot-brand" href="/">
            <img src="/assets/mark.svg" alt="" width={28} height={28} />
            CONSTRUCTION REVIEW
          </Link>
          <span className="foot-caption">Build • Review • Grow</span>
        </div>

        <nav className="foot-links" aria-label="Footer navigation">
          <Link href="/">Home</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/companies">Companies</Link>
          <Link href="/reviews">Reviews</Link>
          <Link href="/news">News &amp; Insights</Link>
          <Link href="/about">About</Link>
          <Link href="/photography">Photography</Link>
        </nav>

        <div className="foot-meta">
          <span className="foot-copy">
            © 2026 Construction Review. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
