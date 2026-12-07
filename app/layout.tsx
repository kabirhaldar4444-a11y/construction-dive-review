import type { Metadata, Viewport } from 'next';
import './construction-review.css';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: {
    default: 'Construction Review — The Construction Brief',
    template: '%s | Construction Review',
  },
  description:
    'Construction Review covers the engineering, delivery, and companies behind construction projects around the world. Explore project reviews, company profiles, news, and plans.',
  icons: { icon: '/assets/mark.svg' },
};

export const viewport: Viewport = {
  themeColor: '#317371',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
