import type {Metadata} from 'next';
import {Plus_Jakarta_Sans, DM_Sans} from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

function resolveSiteUrl(): string {
  const raw = process.env.APP_URL?.trim();
  if (raw && (raw.startsWith('https://') || raw.startsWith('http://'))) {
    try {
      return new URL(raw).origin;
    } catch {
      return 'https://techzconsult.com';
    }
  }
  return 'https://techzconsult.com';
}

const siteUrl = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Techzconsult — Next Gen Technology Partner',
  description:
    'We empower businesses to build, innovate and scale through modern technology, artificial intelligence, professional development and business process solutions.',
  icons: {
    icon: [
      {url: '/favicon.ico', sizes: 'any'},
      {url: '/favicon-48x48.png', type: 'image/png', sizes: '48x48'},
      {url: '/favicon-96x96.png', type: 'image/png', sizes: '96x96'},
      {url: '/icon-192.png', type: 'image/png', sizes: '192x192'},
      {url: '/icon-512.png', type: 'image/png', sizes: '512x512'},
    ],
    shortcut: ['/favicon.ico'],
    apple: [{url: '/apple-icon.png', sizes: '180x180', type: 'image/png'}],
  },
  openGraph: {
    title: 'Techzconsult — Next Gen Technology Partner',
    description:
      'We empower businesses to build, innovate and scale through modern technology, artificial intelligence, professional development and business process solutions.',
    siteName: 'Techzconsult',
    url: siteUrl,
    type: 'website',
    images: [
      {
        url: '/og-logo.png',
        width: 1200,
        height: 630,
        alt: 'Techzconsult Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Techzconsult — Next Gen Technology Partner',
    description:
      'We empower businesses to build, innovate and scale through modern technology, artificial intelligence, professional development and business process solutions.',
    images: ['/og-logo.png'],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Techzconsult',
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${siteUrl}/og-logo.png`,
    email: 'info@techzconsult.com',
    sameAs: [
      'https://www.linkedin.com/company/techzconsult',
      'https://www.instagram.com/techzconsult/',
      'https://www.facebook.com/techzconsult',
    ],
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Techzconsult',
    url: siteUrl,
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-white text-[#0f172a] selection:bg-[#0066ff]/15 selection:text-[#0044ff]"
      >
        {children}
      </body>
    </html>
  );
}
