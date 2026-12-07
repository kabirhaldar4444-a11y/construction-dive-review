'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { employeeRatingByCompany } from '@/lib/review-summaries';
import { COMPANY_REGIONS, companies } from '@/lib/site-data';
import { CompanyTile } from './CompanyTile';
import { Icon } from './Icons';

export function CompaniesCatalog() {
  const [region, setRegion] = useState<string>('All regions');

  const selected = companies.filter(
    (c) => region === 'All regions' || c.region === region,
  );

  return (
    <>
      <div className="chips" role="group" aria-label="Company regions">
        {COMPANY_REGIONS.map((value) => (
          <button
            key={value}
            type="button"
            className="chip"
            aria-pressed={region === value}
            onClick={() => setRegion(value)}
          >
            {value}
          </button>
        ))}
      </div>
      <div className="company-grid">
        {selected.map((company) => {
          const rating = employeeRatingByCompany[company.id];
          return (
            <article key={company.id} className="company-card">
              <CompanyTile company={company} />
              <div className="company-card-copy">
                <span className="category">{company.focus}</span>
                <p>{company.bio}</p>
                <div className="company-card-foot">
                  {rating ? (
                    <span className="card-rating">
                      <span className="card-rating-star" aria-hidden="true">
                        ★
                      </span>
                      {rating.avg.toFixed(1)}{' '}
                      <span>({rating.count} employee)</span>
                    </span>
                  ) : (
                    <span className="card-rating">
                      <span>{company.region}</span>
                    </span>
                  )}
                  <Link className="inline-link" href={`/company/${company.id}`}>
                    View company
                    <Icon name="arrow-right" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
