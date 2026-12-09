'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { PROJECT_COUNTRIES } from '@/lib/site-data';
import { Icon } from './Icons';

export function SiteSidebar({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const pathname = usePathname() || '/';
  const searchParams = useSearchParams();
  const activeCountry = searchParams.get('country') || '';
  const activeYear = searchParams.get('year') || '2027';

  const [openSections, setOpenSections] = useState({
    tools: false,
    awards: true,
    country: true,
    more: true,
  });

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isHome = pathname === '/';
  const isCompanies =
    pathname.startsWith('/companies') || pathname.startsWith('/company/');
  const isReviews = pathname.startsWith('/reviews');
  const isProjects =
    (pathname.startsWith('/projects') || pathname.startsWith('/project/')) &&
    !activeCountry;

  return (
    <>
      {mobileOpen && (
        <div
          className="ab-sidebar-backdrop"
          aria-hidden="true"
          onClick={onCloseMobile}
        />
      )}
      <aside
        className={`ab-sidebar ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Sidebar navigation"
      >
        <div className="ab-sidebar-scroll">
          <nav className="ab-nav-primary" aria-label="Main sections">
            <Link
              href="/"
              className={`ab-nav-item ${isHome ? 'is-active' : ''}`}
              onClick={onCloseMobile}
            >
              <Icon name="home" />
              <span>Home</span>
            </Link>
            <Link
              href="/companies"
              className={`ab-nav-item ${isCompanies ? 'is-active' : ''}`}
              onClick={onCloseMobile}
            >
              <Icon name="building" />
              <span>Companies</span>
            </Link>
            <Link
              href="/reviews"
              className={`ab-nav-item ${isReviews ? 'is-active' : ''}`}
              onClick={onCloseMobile}
            >
              <Icon name="star" />
              <span>Reviews</span>
            </Link>
            <Link
              href="/projects"
              className={`ab-nav-item ${isProjects ? 'is-active' : ''}`}
              onClick={onCloseMobile}
            >
              <Icon name="layers" />
              <span>Projects</span>
            </Link>
          </nav>

          <div className="ab-sidebar-divider" />

          {/* TOOLS */}
          <div className="ab-sidebar-group">
            <button
              type="button"
              className="ab-group-toggle"
              aria-expanded={openSections.tools}
              onClick={() => toggleSection('tools')}
            >
              <span>TOOLS</span>
              <Icon name="chevron-down" />
            </button>
            {openSections.tools && (
              <div className="ab-group-items">
                <Link
                  href="/compare"
                  className={`ab-sub-item ${pathname === '/compare' ? 'is-active' : ''}`}
                  onClick={onCloseMobile}
                >
                  <Icon name="bolt" />
                  <span>Compare Companies</span>
                </Link>
                <Link
                  href="/news"
                  className={`ab-sub-item ${pathname.startsWith('/news') || pathname.startsWith('/story/') ? 'is-active' : ''}`}
                  onClick={onCloseMobile}
                >
                  <Icon name="article" />
                  <span>News &amp; Insights</span>
                </Link>
                <Link
                  href="/photography"
                  className={`ab-sub-item ${pathname === '/photography' ? 'is-active' : ''}`}
                  onClick={onCloseMobile}
                >
                  <Icon name="book" />
                  <span>Photography</span>
                </Link>
              </div>
            )}
          </div>

          <div className="ab-sidebar-divider" />

          {/* AWARDS */}
          <div className="ab-sidebar-group">
            <button
              type="button"
              className="ab-group-toggle"
              aria-expanded={openSections.awards}
              onClick={() => toggleSection('awards')}
            >
              <span>AWARDS</span>
              <Icon name="chevron-down" />
            </button>
            {openSections.awards && (
              <div className="ab-group-items">
                <Link
                  href="/awards?year=2027"
                  className={`ab-sub-item ${pathname === '/awards' && activeYear === '2027' ? 'is-active' : ''}`}
                  onClick={onCloseMobile}
                >
                  <span className="ab-year-badge">27</span>
                  <span>CRCA 2027</span>
                  <span className="ab-rate-pill">RATE NOW</span>
                </Link>
                <Link
                  href="/awards?year=2026"
                  className={`ab-sub-item ${pathname === '/awards' && activeYear === '2026' ? 'is-active' : ''}`}
                  onClick={onCloseMobile}
                >
                  <span className="ab-year-badge">26</span>
                  <span>CRCA 2026</span>
                </Link>
                <Link
                  href="/awards?year=2025"
                  className={`ab-sub-item ${pathname === '/awards' && activeYear === '2025' ? 'is-active' : ''}`}
                  onClick={onCloseMobile}
                >
                  <span className="ab-year-badge">25</span>
                  <span>CRCA 2025</span>
                </Link>
              </div>
            )}
          </div>

          <div className="ab-sidebar-divider" />

          {/* COUNTRY (replaces COMMUNITIES with project countries) */}
          <div className="ab-sidebar-group">
            <button
              type="button"
              className="ab-group-toggle"
              aria-expanded={openSections.country}
              onClick={() => toggleSection('country')}
            >
              <span>COUNTRY</span>
              <Icon name="chevron-down" />
            </button>
            {openSections.country && (
              <div className="ab-group-items">
                {PROJECT_COUNTRIES.map((country) => {
                  const isCountryActive =
                    pathname.startsWith('/projects') &&
                    activeCountry.toLowerCase() === country.name.toLowerCase();
                  return (
                    <Link
                      key={country.name}
                      href={`/projects?country=${encodeURIComponent(country.name)}`}
                      className={`ab-sub-item ${isCountryActive ? 'is-active' : ''}`}
                      onClick={onCloseMobile}
                    >
                      <Icon name="pin" />
                      <span>{country.name}</span>
                      <span className="ab-count-pill">{country.count}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="ab-sidebar-divider" />

          {/* MORE */}
          <div className="ab-sidebar-group">
            <button
              type="button"
              className="ab-group-toggle"
              aria-expanded={openSections.more}
              onClick={() => toggleSection('more')}
            >
              <span>MORE</span>
              <Icon name="chevron-down" />
            </button>
            {openSections.more && (
              <div className="ab-group-items">
                <Link
                  href="/about"
                  className={`ab-sub-item ${pathname === '/about' ? 'is-active' : ''}`}
                  onClick={onCloseMobile}
                >
                  <Icon name="info" />
                  <span>About Us</span>
                </Link>
                <Link
                  href="/team"
                  className={`ab-sub-item ${pathname === '/team' ? 'is-active' : ''}`}
                  onClick={onCloseMobile}
                >
                  <Icon name="users" />
                  <span>Our Team</span>
                </Link>
                <Link
                  href="/email-us"
                  className={`ab-sub-item ${pathname === '/email-us' ? 'is-active' : ''}`}
                  onClick={onCloseMobile}
                >
                  <Icon name="mail" />
                  <span>Email Us</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="ab-sidebar-foot">
          <Link href="/about#privacy" onClick={onCloseMobile}>
            Privacy
          </Link>
          <Link href="/email-us" onClick={onCloseMobile}>
            Grievances
          </Link>
          <Link href="/about#terms" onClick={onCloseMobile}>
            Terms of Use
          </Link>
        </div>
      </aside>
    </>
  );
}

