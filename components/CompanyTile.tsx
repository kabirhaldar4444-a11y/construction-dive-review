import React from 'react';
import Link from 'next/link';
import type { Company } from '@/lib/site-data';

export function CompanyTile({ company }: { company: Company }) {
  return (
    <Link href={`/company/${company.id}`} className="company-tile">
      <span className={`company-monogram m-${company.id}`}>{company.mark}</span>
      <span>
        <b>{company.name}</b>
        <small>{company.country}</small>
      </span>
    </Link>
  );
}

