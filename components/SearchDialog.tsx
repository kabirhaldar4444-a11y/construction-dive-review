'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Icon } from './Icons';
import {
  CONSTRUCTION_AWARDS_DIRECTORY,
  VERIFIED_AWARD_WINNERS,
} from '@/lib/awards-data';
import { companies, companyById, formatDate, projects, stories } from '@/lib/site-data';

type SearchEntry = {
  kind: string;
  title: string;
  sub: string;
  href: string;
  terms: string[];
};

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');

  const searchEntries = useMemo<SearchEntry[]>(
    () => [
      ...projects.map((p) => ({
        kind: 'Project review',
        title: p.title,
        sub: p.place,
        href: `/project/${p.id}`,
        terms: [
          p.sector,
          p.region,
          companyById[p.company].name,
          companyById[p.company].short,
          ...(p.subcontractor
            ? [companyById[p.subcontractor].name, companyById[p.subcontractor].short]
            : []),
          p.deck,
        ],
      })),
      ...companies.map((c) => ({
        kind: 'Company',
        title: c.name,
        sub: c.country,
        href: `/company/${c.id}`,
        terms: [c.short, c.focus, c.region],
      })),
      ...stories.map((s) => ({
        kind: 'News & plans',
        title: s.title,
        sub: formatDate(s.date),
        href: `/story/${s.id}`,
        terms: [s.tag, s.type, s.deck, companyById[s.company].name, companyById[s.company].short],
      })),
      ...VERIFIED_AWARD_WINNERS.map((w) => ({
        kind: 'Award winner',
        title: w.title,
        sub: `${w.awardBody} (${w.year})`,
        href: `/awards?tab=winners`,
        terms: [w.contractor, w.location, w.category, w.distinction],
      })),
      ...CONSTRUCTION_AWARDS_DIRECTORY.slice(0, 60).map((a) => ({
        kind: 'Award program',
        title: a.name,
        sub: a.region,
        href: `/awards`,
        terms: [a.region, a.deadline, a.awardingDate],
      })),
    ],
    [],
  );

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open) {
      if (!el.open) el.showModal();
      inputRef.current?.focus();
    } else if (el.open) {
      el.close();
    }
  }, [open]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const trimmed = query.trim().toLowerCase();
  const hits = trimmed
    ? searchEntries.filter((item) =>
        trimmed
          .split(/\s+/)
          .every((word) =>
            [item.title, item.sub, ...item.terms].join(' ').toLowerCase().includes(word),
          ),
      )
    : searchEntries.slice(0, 4);

  return (
    <dialog
      ref={dialogRef}
      className="search-dialog"
      id="search-dialog"
      aria-labelledby="search-heading"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === dialogRef.current && dialogRef.current) {
          const box = dialogRef.current.getBoundingClientRect();
          if (
            e.clientX < box.left ||
            e.clientX > box.right ||
            e.clientY < box.top ||
            e.clientY > box.bottom
          ) {
            handleClose();
          }
        }
      }}
    >
      <div className="dialog-head">
        <h2 id="search-heading">Search Construction Review</h2>
        <button
          className="icon-button close-search"
          type="button"
          aria-label="Close search"
          onClick={handleClose}
        >
          <Icon name="close" />
        </button>
      </div>
      <label className="search-field">
        <span className="search-field-icon">
          <Icon name="search" />
        </span>
        <input
          ref={inputRef}
          type="search"
          id="search-input"
          autoComplete="off"
          placeholder="Search projects, companies, or news"
          aria-label="Search projects, companies, or news"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div id="search-results" aria-live="polite">
        <p className="search-summary">
          {trimmed
            ? `${hits.length} ${hits.length === 1 ? 'result' : 'results'}`
            : 'Browse projects'}
        </p>
        {hits.length ? (
          hits.map((item) => (
            <Link
              key={item.href}
              className="search-hit"
              href={item.href}
              onClick={handleClose}
            >
              <span>
                <small>{item.kind}</small>
                <b>{item.title}</b>
              </span>
              <em>{item.sub}</em>
            </Link>
          ))
        ) : (
          <p className="no-hits">Try a project name, contractor, or location.</p>
        )}
      </div>
    </dialog>
  );
}
