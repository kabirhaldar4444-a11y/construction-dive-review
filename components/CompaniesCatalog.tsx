'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { COMPANY_REGIONS, companies } from '@/lib/site-data';
import { CompanyTile } from './CompanyTile';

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
        {selected.map((company) => (
          <article key={company.id} className="company-card">
            <CompanyTile company={company} />
            <div className="company-card-copy">
              <span className="category">{company.focus}</span>
              <p>{company.bio}</p>
              <Link className="inline-link" href={`/company/${company.id}`}>
                View company
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

