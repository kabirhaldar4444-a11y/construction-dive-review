import type { Metadata, Viewport } from 'next';
import './span-review.css';
import { SavedProvider } from '@/components/SavedProvider';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: {
    default: 'Span Review — The Construction Brief',
    template: '%s | Span Review',
  },
  description:
    'Span Review covers the engineering, delivery, and companies behind construction projects around the world. Explore project reviews, company profiles, news, and plans.',
  icons: { icon: '/assets/mark.svg' },
};

export const viewport: Viewport = {
  themeColor: '#192529',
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
        <SavedProvider>
          <SiteHeader />
          <main className="wrap" id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </SavedProvider>
      </body>
    </html>
  );
}
