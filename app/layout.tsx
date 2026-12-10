import type { Metadata, Viewport } from 'next';
import './construction-review.css';
import { AppShell } from '@/components/AppShell';

export const metadata: Metadata = {
  title: {
    default: 'Construction Drive Review — Companies, Projects & Reviews',
    template: '%s | Construction Drive Review',
  },
  description:
    'Construction Drive Review covers the engineering, delivery, and companies behind construction projects around the world. Explore project reviews, company profiles, awards, news, and plans.',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#4f52ff',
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
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
