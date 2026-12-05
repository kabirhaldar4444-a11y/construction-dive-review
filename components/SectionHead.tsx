import React from 'react';
import Link from 'next/link';

export function SectionHead({
  title,
  href,
  label,
}: {
  title: string;
  href?: string;
  label?: string;
}) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {href && label && (
        <Link className="section-link" href={href}>
          {label}
        </Link>
      )}
    </div>
  );
}

