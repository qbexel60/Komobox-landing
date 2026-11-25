import type { Metadata, Viewport } from 'next';
import { Hind_Siliguri, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import RevealObserver from '@/components/RevealObserver';
import { THIS_SITE_URL } from '@/lib/links';

// Qbexel's font, variable: one file covers every weight the page uses.
const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  display: 'swap',
});

// Only for Bangla script and the taka sign (Jakarta has neither); not preloaded.
const hind = Hind_Siliguri({
  variable: '--font-hind',
  subsets: ['bengali'],
  weight: ['400', '500', '600'],
  display: 'swap',
  preload: false,
});

const title = 'KomoBox by Qbexel | Every chat and comment in one team inbox';
const description =
  "KomoBox is the team inbox inside AutoMate for online shops, starting in Bangladesh: every Facebook Messenger and Instagram message, and the comments on your posts and ads, in one place. Share chats with your team, see a customer's delivery history and turn a chat into an order in one tap.";
const shareTitle = 'KomoBox: every chat and comment in one team inbox';
const shareDescription =
  'Messenger, Instagram and the comments on your posts and ads, in one inbox inside AutoMate. Share chats with your team and turn a chat into an order in one tap. Made by Qbexel in Dhaka.';

// Link previews need absolute URLs. NEXT_PUBLIC_SITE_URL wins when set; otherwise the live address is used
// (without this, Vercel falls back to its own *.vercel.app address).
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || THIS_SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  title,
  description,
  applicationName: 'KomoBox',
  authors: [{ name: 'Qbexel', url: 'https://qbexel.com' }],
  creator: 'Qbexel',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'KomoBox by Qbexel',
    title: shareTitle,
    description: shareDescription,
    locale: 'en_BD',
    images: [{ url: '/og-image-1200x630.png', width: 1200, height: 630, alt: 'KomoBox by Qbexel' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: shareTitle,
    description: shareDescription,
    images: ['/og-image-1200x630.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#f6f5ff',
  colorScheme: 'light',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${hind.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <RevealObserver />
      </body>
    </html>
  );
}
