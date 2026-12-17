import './globals.css';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource/jetbrains-mono/latin-400.css';
import './refinements.css';
import './dark-theme.css';
import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { FluidCursor } from '@/components/ui/fluid-cursor';
import {
  ORGANIZATION_JSONLD,
  SITE_URL,
  WEBSITE_JSONLD,
} from '@/lib/seo';

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    google: 'i_oLUQGzbGr5vgDAFQGGLVzEADCPYjNuzLndSVbOOpo',
  },
  alternates: {
    canonical: './',
  },
  title: {
    default: 'HydBuilders — Independent Technology Community in Hyderabad',
    template: '%s — HydBuilders',
  },
  description:
    'HydBuilders is an independent technology community in Hyderabad bringing together students, developers, engineers, researchers, founders, and global technology partners.',
  keywords: [
    'Technology community in Hyderabad',
    'Developer community Hyderabad',
    'AI community Hyderabad',
    'Web3 community Hyderabad',
    'IoT community Hyderabad',
    'Technology hackathons Hyderabad',
    'Developer meetups Hyderabad',
    'Hackathon problem statements',
    'Developer ecosystem India',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${siteUrl}/`,
    siteName: 'HydBuilders',
    title: 'HydBuilders — Built for builders. Made in Hyderabad.',
    description:
      'An independent technology ecosystem in Hyderabad exploring AI, Web3, IoT, Robotics, Cloud, Cybersecurity, Open Source, and Frontier Technologies.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'HydBuilders — Independent Technology Community in Hyderabad',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HydBuilders — Built for builders',
    description:
      'An independent technology community in Hyderabad exploring emerging technologies through hands-on building.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-black text-[#f4f4ef]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([ORGANIZATION_JSONLD, WEBSITE_JSONLD]),
          }}
        />
        <FluidCursor />
        <Header />
        <div id="main-content" className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
