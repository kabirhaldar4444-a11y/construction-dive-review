'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from './Icons';
import { SearchDialog } from './SearchDialog';

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const menuOpen = menuOpenPath === pathname;

  const activeTab =
    pathname === '/'
      ? 'overview'
      : pathname.startsWith('/projects') || pathname.startsWith('/project/')
        ? 'projects'
        : pathname.startsWith('/companies') || pathname.startsWith('/company/')
          ? 'companies'
          : pathname.startsWith('/news') || pathname.startsWith('/story/')
            ? 'news'
            : pathname.startsWith('/reviews')
              ? 'reviews'
              : pathname.startsWith('/about')
                ? 'about'
                : '';

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [menuOpen]);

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
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpenPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="sitehead">
        <div className="wrap header-inner">
          <Link
            className="brand"
            href="/"
            aria-label="Construction Review home"
            onClick={() => setMenuOpenPath(null)}
          >
            <img src="/assets/mark.svg" alt="" width={40} height={40} />
            <span>
              <b>CONSTRUCTION REVIEW</b>
              <small>BUILD • REVIEW • GROW</small>
            </span>
          </Link>

          <nav aria-label="Main navigation" id="primary-nav">
            <Link
              href="/"
              aria-current={activeTab === 'overview' ? 'page' : undefined}
              onClick={() => setMenuOpenPath(null)}
            >
              Home
            </Link>
            <Link
              href="/projects"
              aria-current={activeTab === 'projects' ? 'page' : undefined}
              onClick={() => setMenuOpenPath(null)}
            >
              Projects
            </Link>
            <Link
              href="/companies"
              aria-current={activeTab === 'companies' ? 'page' : undefined}
              onClick={() => setMenuOpenPath(null)}
            >
              Companies
            </Link>
            <Link
              href="/reviews"
              aria-current={activeTab === 'reviews' ? 'page' : undefined}
              onClick={() => setMenuOpenPath(null)}
            >
              Reviews
            </Link>
            <Link
              href="/news"
              aria-current={activeTab === 'news' ? 'page' : undefined}
              onClick={() => setMenuOpenPath(null)}
            >
              News &amp; Insights
            </Link>
            <Link
              href="/about"
              aria-current={activeTab === 'about' ? 'page' : undefined}
              onClick={() => setMenuOpenPath(null)}
            >
              About
            </Link>
          </nav>

          <div className="tools">
            <button
              type="button"
              className="search-toggle search-pill-btn"
              aria-label="Search Construction Review"
              title="Search (press /)"
              onClick={() => setSearchOpen(true)}
            >
              <Icon name="search" />
              <span>Search</span>
              <kbd>/</kbd>
            </button>
            <button
              type="button"
              className="menu-toggle icon-button"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              onClick={() =>
                setMenuOpenPath((prev) => (prev === pathname ? null : pathname))
              }
            >
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
