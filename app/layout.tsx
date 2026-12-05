import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CursorGlow from '@/components/CursorGlow';
import Preloader from '@/components/Preloader';
import ScrollProgress from '@/components/ScrollProgress';
import Ambient from '@/components/Ambient';
import TiltEffect from '@/components/TiltEffect';
import RouteCurtain from '@/components/RouteCurtain';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });

export const metadata: Metadata = {
  title: 'EnG Shiine — Full-Stack Engineer, Product Designer, Data & AI Developer',
  description:
    'I build scalable digital products, intelligent systems, and premium user experiences that solve real-world business problems.',
  keywords: ['Full-Stack Engineer', 'Product Designer', 'AI Developer', 'SaaS', 'UI/UX', 'EnG Shiine'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${inter.variable} ${sora.variable}`}>
      <body className='font-sans'>
        <Preloader />
        <ScrollProgress />
        <Ambient />
        <TiltEffect />
        <RouteCurtain />
        <CursorGlow />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
