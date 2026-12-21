import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CursorGlow from '@/components/CursorGlow';
import Preloader from '@/components/Preloader';
import ScrollProgress from '@/components/ScrollProgress';
import Ambient from '@/components/Ambient';
import RouteCurtain from '@/components/RouteCurtain';
import { LanguageProvider } from '@/lib/i18n';
import { SITE, SITE_URL } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE.title, template: '%s | Eng. Shiine' },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  keywords: [
    ...SITE.alternateNames,
    'Full-Stack Software Engineer',
    'Mobile App Developer',
    'Flutter developer Somalia',
    'Software engineer Garowe',
    'Web developer Somalia',
    'Mareeg Softwares',
    'React',
    'Next.js',
    'Flutter',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: 'en_US',
    alternateLocale: ['so_SO'],
  },
  twitter: { card: 'summary_large_image', title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  // Paste the Google Search Console token into GOOGLE_SITE_VERIFICATION on Vercel to verify ownership.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

// Structured data so Google knows the site, the person and the alternate spellings of the name.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE.name,
      alternateName: SITE.alternateNames,
      url: SITE_URL,
      image: `${SITE_URL}/me.jpeg`,
      jobTitle: SITE.jobTitle,
      email: `mailto:${SITE.email}`,
      address: { '@type': 'PostalAddress', addressLocality: SITE.locality, addressRegion: SITE.region, addressCountry: SITE.country },
      worksFor: { '@type': 'Organization', name: SITE.company.name, url: SITE.company.url },
      knowsAbout: ['Full-stack web development', 'Mobile app development', 'Flutter', 'React', 'Next.js', 'Node.js', 'Supabase', 'ERP systems', 'UI/UX design'],
      sameAs: [SITE.github, SITE.linkedin, SITE.company.url],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE.name,
      alternateName: SITE.alternateNames,
      inLanguage: ['en', 'so'],
      publisher: { '@id': `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${inter.variable} ${sora.variable}`}>
      <body className='font-sans'>
        <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Preloader />
        <ScrollProgress />
        <Ambient />
        <RouteCurtain />
        <CursorGlow />
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
