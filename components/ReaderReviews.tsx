'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { companies, projects } from '@/lib/site-data';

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

function starText(rating: number): string {
  return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

export function ReaderReviews({
  kind,
  subject = '',
}: {
  kind: 'customer' | 'employee';
  subject?: string;
}) {
  const [page, setPage] = useState(1);
  const [retryCount, setRetryCount] = useState(0);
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

  const requestKey = `${kind}:${subject}:${page}:${retryCount}`;

  useEffect(() => {
    let ignore = false;
    const query = new URLSearchParams({
      kind,
      subject,
      page: String(page),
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
  }, [kind, subject, page, requestKey]);

  const loading = state.loading || state.key !== requestKey;
  const { data, error } = state;

  const subtitle =
    kind === 'employee'
      ? `Firsthand accounts of working at ${names.employee[subject] || 'these companies'}.`
      : 'Firsthand accounts from project clients and customers.';

  const last = data ? Math.ceil(data.total / data.size) : 1;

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
      </div>

      <div className="review-content" aria-live="polite" aria-busy={loading}>
        {loading && !data ? (
          'Loading reviews…'
        ) : error ? (
          <div className="review-empty">
            <p>Reviews could not be loaded.</p>
            <button
              type="button"
              className="inline-link"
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
            <div className="rating-summary">
              <b>
                {Number(data.average).toFixed(1)} <small>/ 5</small>
              </b>
              <span>
                {data.total} {data.total === 1 ? 'review' : 'reviews'}
              </span>
            </div>
            <div className="reader-grid">
              {data.items.map((item) => {
                const subjectName = names[item.kind][item.subject] ?? item.subject;
                const href = `/${item.kind === 'employee' ? 'company' : 'project'}/${item.subject}`;
                return (
                  <article key={item.id} className="reader-card">
                    <div className="review-topline">
                      <strong>
                        {item.displayName ||
                          (item.kind === 'customer'
                            ? 'Project customer'
                            : 'Employee reviewer')}
                      </strong>
                      <span>
                        {new Intl.DateTimeFormat('en-GB', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        }).format(new Date(item.updatedAt))}
                      </span>
                    </div>
                    <div className="reader-meta">
                      <span
                        className="stars"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {starText(item.rating)}
                      </span>
                      <Link href={href}>{subjectName}</Link>
                    </div>
                    <p className="review-text">{item.body}</p>
                  </article>
                );
              })}
            </div>
            {last > 1 && (
              <div className="pagination">
                {page > 1 && (
                  <button
                    type="button"
                    className="chip"
                    onClick={() => setPage(Math.max(1, page - 1))}
                  >
                    Previous
                  </button>
                )}
                <span>
                  Page {page} of {last}
                </span>
                {page < last && (
                  <button
                    type="button"
                    className="chip"
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
