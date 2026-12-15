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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hydbuilders.org';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
    'Developer ecosystem India',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'HydBuilders',
    title: 'HydBuilders — Built for builders. Made in Hyderabad.',
    description:
      'An independent technology ecosystem in Hyderabad exploring AI, Web3, IoT, Robotics, Cloud, Cybersecurity, Open Source, and Frontier Technologies.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HydBuilders — Built for builders',
    description:
      'An independent technology community in Hyderabad exploring emerging technologies through hands-on building.',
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
