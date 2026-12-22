import './globals.css';
import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Amara Voss — Actor & Performer',
  description:
    'Portfolio of Amara Voss, actor and performer. Screen, stage and selected work.',
  openGraph: {
    title: 'Amara Voss — Actor & Performer',
    description: 'Screen, stage and selected work.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0d0b08' },
    { media: '(prefers-color-scheme: light)', color: '#f0ebe0' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${cormorant.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
