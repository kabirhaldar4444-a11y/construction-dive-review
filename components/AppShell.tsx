'use client';

import React from 'react';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="gcr-shell">
      <SiteHeader />
      <main id="main" tabIndex={-1} className="gcr-container" style={{ paddingBlock: '12px 48px', flex: 1 }}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
