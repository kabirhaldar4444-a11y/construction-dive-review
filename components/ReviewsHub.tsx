'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { companies, projects } from '@/lib/site-data';
import { PageLead } from './PageLead';
import { ReaderReviews } from './ReaderReviews';

const titles = {
  customer: 'Customer reviews',
  employee: 'Employee reviews',
} as const;

export function ReviewsHub({
  kind = 'customer',
  subject = '',
}: {
  kind?: string;
  subject?: string;
}) {
  const router = useRouter();
  const safeKind: 'customer' | 'employee' =
    kind === 'employee' ? 'employee' : 'customer';

  const options =
    safeKind === 'customer'
      ? projects.map((p) => [p.id, p.title] as const)
      : companies.map((c) => [c.id, c.name] as const);

  const validSubject = options.some(([id]) => id === subject) ? subject : '';

  return (
    <>
      <PageLead
        kicker="Community desk"
        title="Reader reviews"
        deck="Explore project experiences from customers and workplace feedback from employees."
      />
      <div className="community-filters">
        <div className="chips" role="group" aria-label="Review type">
          {(Object.entries(titles) as ['customer' | 'employee', string][]).map(
            ([key, label]) => (
              <Link
                key={key}
                className="chip"
                aria-current={safeKind === key ? 'page' : undefined}
                href={`/reviews/${key}`}
              >
                {label}
              </Link>
            ),
          )}
        </div>
        <label className="select-label">
          {safeKind === 'customer' ? 'Project' : 'Company'}
          <select
            id="review-subject-filter"
            value={validSubject}
            onChange={(e) => {
              const val = e.target.value;
              router.push(`/reviews/${safeKind}${val ? `/${val}` : ''}`);
            }}
          >
            <option value="">
              {safeKind === 'customer' ? 'All projects' : 'All companies'}
            </option>
            {options.map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <ReaderReviews kind={safeKind} subject={validSubject} />
    </>
  );
}

