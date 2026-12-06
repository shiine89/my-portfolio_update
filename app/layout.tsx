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

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });

export const metadata: Metadata = {
  title: 'EnG Shiine — Full-Stack & App Developer',
  description: 'Full-stack and mobile app developer building web platforms, iOS & Android apps and APIs.',
  keywords: ['Full-Stack Developer', 'App Developer', 'React', 'Next.js', 'React Native', 'Flutter', 'EnG Shiine'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${inter.variable} ${sora.variable}`}>
      <body className='font-sans'>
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
