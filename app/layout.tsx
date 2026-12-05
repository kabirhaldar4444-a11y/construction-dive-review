import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Span Review',
  description: 'International construction projects, company plans, and reader reviews.',
  icons: { icon: '/assets/mark.svg' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
