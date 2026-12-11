import '@fontsource-variable/inter';
import '@fontsource-variable/playwrite-it-trad';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/jetbrains-mono/800.css';
import './globals.css';
import { SITE_URL } from '@/lib/config';
import { SpeedInsights } from '@vercel/speed-insights/next';

const TITLE = 'Splitlee — Your bank texts. Splitlee does the math.';
const DESCRIPTION =
  'Splitlee is a free Android app that turns your bank SMS into expenses automatically — split, settle with UPI, and track trips. No account, no server. Your data stays yours.';
const OG_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: 'Splitlee — Your bank texts. Splitlee does the math.' };

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Splitlee',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  // Google Search Console ownership check (needed for Google sign-in branding).
  verification: {
    google: 's81R3qgmjPiKYkl-QXBIc9wS2YUZCb_hSX4THzQa_iI',
  },
};

export const viewport = { themeColor: '#0b100e' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body className="bg-bg font-sans leading-normal text-[#eef2ef]">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
