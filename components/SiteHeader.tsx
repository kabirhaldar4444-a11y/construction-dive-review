'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Icon } from './Icons';
import { SearchDialog } from './SearchDialog';

export function SiteHeader({
  mobileSidebarOpen,
  onToggleMobileSidebar,
}: {
  mobileSidebarOpen: boolean;
  onToggleMobileSidebar: () => void;
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchScope, setSearchScope] = useState<'Companies' | 'Projects' | 'Reviews'>('Reviews');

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
      <header className="ab-topbar">
        <div className="ab-topbar-inner">
          <div className="ab-topbar-left">
            <button
              type="button"
              className="ab-mobile-menu-btn"
              aria-label={mobileSidebarOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileSidebarOpen}
              onClick={onToggleMobileSidebar}
            >
              <Icon name={mobileSidebarOpen ? 'close' : 'menu'} />
            </button>
            <Link className="ab-brand" href="/" aria-label="Construction Review home">
              <span className="ab-brand-mark">
                <img src="/assets/mark.svg" alt="" width={28} height={28} />
              </span>
              <span className="ab-brand-name">ConstructionReview</span>
            </Link>
          </div>

          <div className="ab-search-bar-wrap">
            <div className="ab-search-pill">
              <button
                type="button"
                className="ab-search-trigger"
                onClick={() => setSearchOpen(true)}
                aria-label="Search companies, projects, and reviews"
              >
                <Icon name="search" />
                <span className="ab-search-placeholder">
                  Search <strong>Company</strong> or Project
                </span>
              </button>
              <span className="ab-search-divider" aria-hidden="true" />
              <label className="ab-search-scope">
                <span className="sr-only">Search category</span>
                <select
                  value={searchScope}
                  onChange={(e) =>
                    setSearchScope(e.target.value as 'Companies' | 'Projects' | 'Reviews')
                  }
                  aria-label="Search scope"
                >
                  <option value="Reviews">Reviews</option>
                  <option value="Companies">Companies</option>
                  <option value="Projects">Projects</option>
                </select>
              </label>
            </div>
          </div>

          <div className="ab-topbar-right">
            <Link href="/reviews" className="ab-topbar-cta">
              Write a Review
            </Link>
          </div>
        </div>
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
