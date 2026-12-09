import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ProjectsCatalog } from '@/components/ProjectsCatalog';

export const metadata: Metadata = {
  title: 'Projects',
};

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="ab-page-sub">Loading projects...</div>}>
      <ProjectsCatalog />
    </Suspense>
  );
}
