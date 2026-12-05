import type { Metadata } from 'next';
import { PageLead } from '@/components/PageLead';
import { SavedArticles } from '@/components/SavedArticles';

export const metadata: Metadata = {
  title: 'Saved articles',
};

export default function SavedPage() {
  return (
    <>
      <PageLead
        kicker="Reading list"
        title="Saved articles"
        deck="Your bookmarked project reviews and news, kept in this browser."
      />
      <SavedArticles />
    </>
  );
}

