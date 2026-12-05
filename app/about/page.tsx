import type { Metadata } from 'next';
import { PageLead } from '@/components/PageLead';

export const metadata: Metadata = {
  title: 'Editorial approach',
};

export default function AboutPage() {
  return (
    <>
      <PageLead
        kicker="About Span Review"
        title="Editorial approach"
        deck="How we review construction projects and report company plans."
      />
      <article className="prose about-prose">
        <section>
          <h2>Start with the engineering decision</h2>
          <p>
            Each review looks at a specific constraint, the design or
            construction choice it led to, and the consequences for delivery or
            operation. Our assessments explain the reasoning behind the
            judgement.
          </p>
        </section>
        <section>
          <h2>Identify each company’s role</h2>
          <p>
            Major projects involve clients, designers, joint ventures and many
            contractors. Company profiles identify the package or responsibility
            held by the firm in focus.
          </p>
        </section>
        <section>
          <h2>Keep the record dated</h2>
          <p>
            News and plans carry the date of the announcement. Forecasts are
            attributed to the company or project owner. This curated edition
            was prepared on 4 December 2026.
          </p>
        </section>
      </article>
    </>
  );
}

