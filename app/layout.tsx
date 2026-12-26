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

export const metadata: Metadata = {
  title: 'Techzconsult — Next Gen Technology Partner',
  description:
    'We empower businesses to build, innovate and scale through modern technology, artificial intelligence, professional development and business process solutions.',
  openGraph: {
    title: 'Techzconsult — Next Gen Technology Partner',
    description:
      'We empower businesses to build, innovate and scale through modern technology, artificial intelligence, professional development and business process solutions.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Techzconsult — Next Gen Technology Partner',
    description:
      'We empower businesses to build, innovate and scale through modern technology, artificial intelligence, professional development and business process solutions.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-white text-[#0f172a] selection:bg-[#0066ff]/15 selection:text-[#0044ff]"
      >
        {children}
      </body>
    </html>
  );
}
