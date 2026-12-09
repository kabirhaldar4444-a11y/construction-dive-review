'use client';

import React, { Suspense, useState } from 'react';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { SiteSidebar } from './SiteSidebar';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="ab-shell">
      <SiteHeader
        mobileSidebarOpen={mobileSidebarOpen}
        onToggleMobileSidebar={() => setMobileSidebarOpen((v) => !v)}
      />
      <div className="ab-workspace">
        <Suspense fallback={<aside className="ab-sidebar" aria-hidden="true" />}>
          <SiteSidebar
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />
        </Suspense>
        <div className="ab-content-column">
          <main id="main" tabIndex={-1} className="ab-main">
            {children}
          </main>
          <SiteFooter />
        </div>
      </div>
    </div>
  );
}

