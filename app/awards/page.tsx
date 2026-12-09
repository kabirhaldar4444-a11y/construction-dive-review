import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { AwardsView } from '@/components/AwardsView';

export const metadata: Metadata = {
  title: 'Awards — CRCA',
};

export default function AwardsPage() {
  return (
    <Suspense fallback={<div className="ab-page-sub">Loading awards...</div>}>
      <AwardsView />
    </Suspense>
  );
}

