'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { companies, projects } from '@/lib/site-data';
import { Icon } from './Icons';

type ReviewItem = {
  id: number;
  kind: 'customer' | 'employee';
  subject: string;
  rating: number;
  displayName: string;
  body: string;
  updatedAt: number;
};

type ReviewsPayload = {
  total: number;
  average: number | null;
  breakdown?: Record<number, number>;
  items: ReviewItem[];
  page: number;
  size: number;
};

const names: Record<'customer' | 'employee', Record<string, string>> = {
  customer: Object.fromEntries(projects.map((p) => [p.id, p.title])),
  employee: Object.fromEntries(companies.map((c) => [c.id, c.name])),
};

const titles = {
  customer: 'Customer reviews',
  employee: 'Employee reviews',
} as const;

function parseReviewer(displayName: string, kind: 'customer' | 'employee') {
  const fallback = kind === 'customer' ? 'Project customer' : 'Employee reviewer';
  const raw = (displayName || fallback).trim();
  const parts = raw.split(/\s*·\s*/);
  const author = parts[0] || fallback;
  const location = parts.slice(1).join(' · ');
  const initials = author
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
  return { author, location, initials: initials || 'CR' };
}

function starText(rating: number): string {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
}

const AVATAR_TONES = ['tone-teal', 'tone-orange', 'tone-sage', 'tone-umber'] as const;

export function ReaderReviews({
  kind,
  subject = '',
}: {
  kind: 'customer' | 'employee';
  subject?: string;
}) {
  const [retryCount, setRetryCount] = useState(0);
  const [starState, setStarState] = useState<{ key: string; star: number | null }>({
    key: '',
    star: null,
  });
  const filterKey = `${kind}:${subject}`;
  const starFilter = starState.key === filterKey ? starState.star : null;
  const toggleStarFilter = (star: number | null) => {
    setStarState((prev) => {
      const current = prev.key === filterKey ? prev.star : null;
      return {
        key: filterKey,
        star: star === null ? null : current === star ? null : star,
      };
    });
  };
  const [state, setState] = useState<{
    data: ReviewsPayload | null;
    loading: boolean;
    error: boolean;
    key: string;
  }>({
    data: null,
    loading: true,
    error: false,
    key: '',
  });

  const requestKey = `${kind}:${subject}:${retryCount}`;

  useEffect(() => {
    let ignore = false;
    const query = new URLSearchParams({
      kind,
      subject,
      page: '1',
    });

    fetch(`/api/reviews?${query.toString()}`, { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Reviews could not be loaded.');
        return response.json() as Promise<ReviewsPayload>;
      })
      .then((json) => {
        if (!ignore) {
          setState({ data: json, loading: false, error: false, key: requestKey });
        }
      })
      .catch(() => {
        if (!ignore) {
          setState((prev) => ({
            data: prev.data,
            loading: false,
            error: true,
            key: requestKey,
          }));
        }
      });

    return () => {
      ignore = true;
    };
  }, [kind, subject, requestKey]);

  const loading = state.loading || state.key !== requestKey;
  const { data, error } = state;

  const breakdown = useMemo(() => {
    if (data?.breakdown) return data.breakdown;
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    for (const item of data?.items ?? []) {
      const bucket = Math.floor(item.rating);
      if (bucket >= 1 && bucket <= 5) {
        counts[bucket] = (counts[bucket] || 0) + 1;
      }
    }
    return counts;
  }, [data]);

  const visibleItems = useMemo(() => {
    const list = data?.items ?? [];
    if (starFilter === null) return list;
    return list.filter((item) => Math.floor(item.rating) === starFilter);
  }, [data, starFilter]);

  const subtitle =
    kind === 'employee'
      ? `Firsthand accounts of working at ${names.employee[subject] || 'covered construction firms'}.`
      : `Firsthand operational feedback from ${names.customer[subject] || 'project clients and operators'}.`;

  return (
    <section className="reader-panel" data-kind={kind} data-subject={subject}>
      <div className="reader-head">
        <div>
          <p className="eyebrow">
            <i />
            Reader perspectives
          </p>
          <h2>{titles[kind]}</h2>
          <p>{subtitle}</p>
        </div>
        {data && data.total > 0 && (
          <span className="reviews-count-pill">
            <Icon name="shield" />
            {data.total} verified {data.total === 1 ? 'account' : 'accounts'}
          </span>
        )}
      </div>

      <div className="review-content" aria-live="polite" aria-busy={loading}>
        {loading && !data ? (
          <div className="review-loading-grid" aria-hidden="true">
            <div className="review-skeleton" />
            <div className="review-skeleton" />
          </div>
        ) : error ? (
          <div className="review-empty">
            <p>Reviews could not be loaded.</p>
            <button
              type="button"
              className="btn-teal"
              onClick={() => setRetryCount((c) => c + 1)}
            >
              Try again
            </button>
          </div>
        ) : !data || !data.total ? (
          <div className="review-empty">
            <span className="empty-stars" aria-hidden="true">
              ☆☆☆☆☆
            </span>
            <div>
              <strong>No {kind} reviews yet</strong>
              <p>There are no {kind} reviews to display yet.</p>
            </div>
          </div>
        ) : (
          <>
            <div className="rating-overview-card">
              <div className="rating-score-block">
                <div className="rating-score-num">
                  <b>{Number(data.average).toFixed(1)}</b>
                  <span>/ 5.0</span>
                </div>
                <div
                  className="rating-score-stars"
                  aria-label={`Average ${Number(data.average).toFixed(1)} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className={
                        n <= Math.round(Number(data.average))
                          ? 'star-filled'
                          : 'star-muted'
                      }
                      aria-hidden="true"
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="rating-score-caption">
                  Based on {data.total}{' '}
                  {data.total === 1 ? 'verified review' : 'verified reviews'}
                </p>
              </div>

              <div className="rating-bars" aria-label="Rating distribution">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = breakdown[star] ?? 0;
                  const pct = data.total
                    ? Math.round((count / data.total) * 100)
                    : 0;
                  return (
                    <button
                      key={star}
                      type="button"
                      className={`rating-bar-row${starFilter === star ? ' is-active' : ''}`}
                      onClick={() => toggleStarFilter(star)}
                      disabled={count === 0}
                      title={
                        count > 0
                          ? `Filter by ${star}-star reviews (${count})`
                          : undefined
                      }
                    >
                      <span className="rating-bar-label">{star} ★</span>
                      <span className="rating-bar-track">
                        <span
                          className="rating-bar-fill"
                          style={{ width: `${pct}%` }}
                        />
                      </span>
                      <span className="rating-bar-count">{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rating-highlights">
                <span className="rating-highlight-badge">
                  {kind === 'customer'
                    ? 'Client & Operator Feedback'
                    : 'Engineering & Site Workforce'}
                </span>
                <h3>
                  {subject
                    ? names[kind][subject]
                    : kind === 'customer'
                      ? 'Across all reviewed projects'
                      : 'Across all covered contractors'}
                </h3>
                <p>
                  Showing <strong>{visibleItems.length}</strong> of{' '}
                  <strong>{data.total}</strong>{' '}
                  {starFilter !== null ? `${starFilter}-star ` : ''}
                  reviews in full.
                </p>
                {starFilter !== null && (
                  <button
                    type="button"
                    className="rating-clear-btn"
                    onClick={() => toggleStarFilter(null)}
                  >
                    Show all ratings
                  </button>
                )}
              </div>
            </div>

            {data.total > 3 && (
              <div className="chips review-star-chips" role="group" aria-label="Filter by star rating">
                <button
                  type="button"
                  className="chip"
                  aria-pressed={starFilter === null}
                  onClick={() => toggleStarFilter(null)}
                >
                  All ratings ({data.total})
                </button>
                {[5, 4, 3].map((star) => {
                  const count = breakdown[star] ?? 0;
                  if (!count) return null;
                  return (
                    <button
                      key={star}
                      type="button"
                      className="chip"
                      aria-pressed={starFilter === star}
                      onClick={() => toggleStarFilter(star)}
                    >
                      {star} ★ ({count})
                    </button>
                  );
                })}
              </div>
            )}

            <div className="reader-grid">
              {visibleItems.map((item, idx) => {
                const subjectName = names[item.kind][item.subject] ?? item.subject;
                const href = `/${item.kind === 'employee' ? 'company' : 'project'}/${item.subject}`;
                const { author, location, initials } = parseReviewer(
                  item.displayName,
                  item.kind,
                );
                const tone = AVATAR_TONES[idx % AVATAR_TONES.length];

                return (
                  <article key={item.id} className="reader-card">
                    <div className="reader-card-top">
                      <div className="reader-author">
                        <span className={`reader-avatar ${tone}`} aria-hidden="true">
                          {initials}
                        </span>
                        <div>
                          <strong>{author}</strong>
                          {location && (
                            <span className="reader-location">
                              <Icon name="pin" />
                              {location}
                            </span>
                          )}
                        </div>
                      </div>
                      <time
                        className="reader-date-pill"
                        dateTime={new Date(item.updatedAt).toISOString().slice(0, 10)}
                      >
                        {new Intl.DateTimeFormat('en-GB', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        }).format(new Date(item.updatedAt))}
                      </time>
                    </div>

                    <div className="reader-rating-row">
                      <span
                        className="reader-stars-pill"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        <span className="stars">{starText(item.rating)}</span>
                        <b>{item.rating}.0</b>
                      </span>
                      <span className="reader-kind-pill">
                        {item.kind === 'customer' ? 'Project review' : 'Workplace review'}
                      </span>
                    </div>

                    <blockquote className="review-quote">
                      <p className="review-text">{item.body}</p>
                    </blockquote>

                    <div className="reader-card-foot">
                      <Link className="reader-subject-link" href={href}>
                        <Icon name={item.kind === 'employee' ? 'building' : 'layers'} />
                        <span>{subjectName}</span>
                        <Icon name="arrow-right" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
