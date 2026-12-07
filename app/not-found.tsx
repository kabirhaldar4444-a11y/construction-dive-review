import Link from 'next/link';
import { PageLead } from '@/components/PageLead';

export default function NotFound() {
  return (
    <div className="wrap page-shell">
      <PageLead
        kicker="Construction Review"
        title="Page not found"
        deck="This address does not match an article in the journal."
      />
      <Link className="btn-primary" href="/">
        Back to overview
      </Link>
    </div>
  );
}
