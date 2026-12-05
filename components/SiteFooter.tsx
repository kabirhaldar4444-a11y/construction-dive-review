import React from 'react';
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap foot-inner">
        <Link className="foot-brand" href="/">
          <img src="/assets/mark.svg" alt="" width={26} height={26} />
          Span Review
        </Link>
        <span className="foot-caption">Global construction coverage</span>
        <div className="foot-links">
          <Link href="/about">Editorial approach</Link>
          <Link href="/photography">Photography</Link>
        </div>
      </div>
    </footer>
  );
}

