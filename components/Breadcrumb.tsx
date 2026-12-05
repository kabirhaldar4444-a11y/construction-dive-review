import React from 'react';
import Link from 'next/link';

export function Breadcrumb({
  label,
  href,
  current,
}: {
  label: string;
  href: string;
  current: string;
}) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      <Link href="/">Overview</Link>
      <i>/</i>
      <Link href={href}>{label}</Link>
      <i>/</i>
      <span>{current}</span>
    </nav>
  );
}

