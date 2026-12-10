'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from './Icons';
import { SearchDialog } from './SearchDialog';

const NAV_LINKS = [
  { href: '/', label: 'News', match: (p: string) => p === '/' || p.startsWith('/news') || p.startsWith('/story/') },
  { href: '/projects', label: 'Projects', match: (p: string) => p.startsWith('/projects') || p.startsWith('/project/') },
  { href: '/companies', label: 'Companies', match: (p: string) => p.startsWith('/companies') || p.startsWith('/company/') },
  { href: '/reviews', label: 'Reviews', match: (p: string) => p.startsWith('/reviews') },
  { href: '/awards', label: 'Awards', match: (p: string) => p.startsWith('/awards') },
  { href: '/compare', label: 'Compare', match: (p: string) => p.startsWith('/compare') },
];

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        e.key === '/' &&
        !document.querySelector('dialog[open]') &&
        target &&
        !/INPUT|TEXTAREA|SELECT/.test(target.tagName)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="gcr-header">
        <div className="gcr-container gcr-header-inner">
          <Link className="gcr-brand" href="/" aria-label="Construction Drive Review home">
            <span className="gcr-brand-code">CDR</span>
            <span className="gcr-brand-divider" aria-hidden="true" />
            <span className="gcr-brand-sub">
              <span>Construction</span>
              <span>Drive</span>
              <span>Review</span>
            </span>
          </Link>

          <nav className="gcr-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`gcr-nav-link ${active ? 'is-active' : ''}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="gcr-header-actions">
            <button
              type="button"
              className="gcr-icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search companies, projects, and news"
            >
              <Icon name="search" />
            </button>
            <Link href="/news" className="gcr-subscribe-btn">
              <span>Subscribe</span>
              <Icon name="mail" />
            </Link>
            <button
              type="button"
              className="gcr-mobile-toggle"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              <Icon name={mobileMenuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>

        <div className={`gcr-mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}>
          {NAV_LINKS.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`gcr-nav-link ${active ? 'is-active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/reviews"
            className="gcr-nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Write a Review
          </Link>
        </div>
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
