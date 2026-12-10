import React from 'react';
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="ab-footer">
      <div className="ab-footer-inner">
        <div className="ab-footer-brand">
          <Link className="ab-footer-logo" href="/">
            <img src="/assets/mark.svg" alt="" width={22} height={22} />
            <span>Construction Drive Review</span>
          </Link>
          <span className="ab-footer-copy">
            © 2026 Construction Drive Review. All rights reserved.
          </span>
        </div>

        <nav className="ab-footer-links" aria-label="Footer navigation">
          <Link href="/">Home</Link>
          <Link href="/companies">Companies</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/reviews">Reviews</Link>
          <Link href="/awards">Awards</Link>
          <Link href="/compare">Compare</Link>
          <Link href="/about">About Us</Link>
          <Link href="/team">Our Team</Link>
          <Link href="/email-us">Email Us</Link>
        </nav>
      </div>
    </footer>
  );
}
