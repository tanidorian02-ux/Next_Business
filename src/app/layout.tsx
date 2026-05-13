import type { Metadata } from 'next';
import { DM_Mono, Syne } from 'next/font/google';
import './globals.css';
import NoraChatWidget from '@/components/nora/NoraChatWidget';

const syne = Syne({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-display',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'NEXUS Partners | Business Locatie',
  description: 'Ontdek de TOPbedrijven waar u direct mee kan connecteren. NEXUS Business Partners netwerk in Lommel.',
  icons: {
    icon: '/logos/NEXUS-LOGO-NORM.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${syne.variable} ${dmMono.variable}`}>
      <body className="bg-[#080808] font-body text-white antialiased">
        {children}
        <NoraChatWidget />
      </body>
    </html>
  );
}
