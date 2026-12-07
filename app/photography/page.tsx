import type { Metadata } from 'next';
import Link from 'next/link';
import { PageLead } from '@/components/PageLead';
import { photographyCredits } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Photography credits',
};

export default function PhotographyPage() {
  return (
    <div className="wrap page-shell">
      <div className="crumb">
        <Link href="/">Construction Review home</Link>
      </div>
      <PageLead
        kicker="Credits"
        title="Photography credits"
        deck="Images are resized and cropped to fit each layout. Creative Commons photographs retain the licenses linked below."
      />
      <ul className="photography-list">
        {photographyCredits.map((item) => (
          <li key={item.id} id={item.id}>
            <img src={`/assets/${item.image}`} alt="" />
            <div>
              <h2>{item.title}</h2>
              <p>
                {item.credit}
                {item.originalUrl && item.licenseName && item.licenseUrl && (
                  <>
                    {' '}
                    <a
                      href={item.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Original photograph
                    </a>{' '}
                    ·{' '}
                    <a
                      href={item.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.licenseName}
                    </a>
                  </>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
