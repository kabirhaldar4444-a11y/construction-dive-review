import Link from 'next/link';
import { PageLead } from '@/components/PageLead';

export default function NotFound() {
  return (
    <>
      <PageLead
        kicker="Span Review"
        title="Page not found"
        deck="This address does not match an article in the journal."
      />
      <Link className="dark-btn" href="/">
        Back to overview
      </Link>
    </>
  );
}

