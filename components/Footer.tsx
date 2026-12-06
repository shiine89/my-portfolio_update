'use client';

import Magnetic from '@/components/Magnetic';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { useLang, type T } from '@/lib/i18n';

const copy = {
  tagline: {
    en: 'Design · Develop · Deliver — turning ideas into digital solutions.',
    so: 'Design · Develop · Deliver — fikradaha oo loo beddelo xalal dijitaal ah.',
  },
  start: { en: 'Start a Project', so: 'Bilow Mashruuc' },
  status: { en: 'Available for new projects', so: 'Diyaar u ah mashaariic cusub' },
  rights: { en: 'All rights reserved.', so: 'Xuquuqda oo dhan way dhowran tahay.' },
} satisfies Record<string, T>;

const links = [
  { label: 'GitHub', href: 'https://github.com/shiine89' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Behance', href: '#' },
  { label: 'Email', href: 'mailto:Abdilaahishiine9@gmail.com' },
  { label: 'Resume', href: '#' },
];

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className='px-4 pb-12 pt-24 relative bg-[#0B2F2D] overflow-hidden'>
      {/* Cinematic background accents */}
      <div className='absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-accent/10 blur-[120px] rounded-full pointer-events-none' />
      <div className='absolute -bottom-24 -left-24 w-96 h-96 bg-bordo/20 blur-[100px] rounded-full pointer-events-none' />

      <div className='mx-auto max-w-7xl relative z-10'>
        <Reveal>
          <div className='glass flex flex-col items-center justify-between gap-12 rounded-glass-lg px-10 py-16 shadow-lux border border-cream/10 backdrop-blur-3xl sm:flex-row bg-[#14504B]/80 transition-all duration-500 hover:border-accent/30'>

            {/* Brand Section */}
            <div className='flex flex-col items-center sm:items-start gap-4'>
              <div className='flex items-center gap-3'>
                <p className='font-display text-3xl font-bold tracking-tighter text-cream'>
                  EnG<span className='text-accent'>.</span>Shiine
                  <span className='ml-3 inline-block h-2 w-2 rounded-full bg-accent animate-pulse' />
                </p>
              </div>
              <p className='text-sm text-cream/50 max-w-xs text-center sm:text-left leading-relaxed font-light'>
                {t(copy.tagline)}
              </p>
            </div>

            {/* Socials & Navigation */}
            <div className='flex flex-col items-center gap-10'>
              <nav aria-label='Footer'>
                <ul className='flex flex-wrap items-center justify-center gap-x-12 gap-y-4'>
                  {links.map((l) => (
                    <li key={l.label}>
                      <Magnetic>
                        <a
                          href={l.href}
                          className='text-xs font-bold uppercase tracking-[0.2em] text-cream/40 transition-all duration-300 hover:text-accent hover:scale-110 inline-block'
                        >
                          {l.label}
                        </a>
                      </Magnetic>
                    </li>
                  ))}
                </ul>
              </nav>

              <Magnetic>
                <Link
                  href='/#contact'
                  className='rounded-full bg-bordo px-10 py-4 text-xs font-bold text-cream transition-colors duration-200 hover:bg-bordo-light uppercase tracking-widest'
                >
                  {t(copy.start)}
                </Link>
              </Magnetic>
            </div>

            {/* Copyright & Status */}
            <div className='flex flex-col items-center sm:items-end gap-3'>
              <div className='flex items-center gap-2 mb-1'>
                <span className='h-1.5 w-1.5 rounded-full bg-accent' />
                <p className='font-mono text-[10px] uppercase tracking-tight text-cream/60'>{t(copy.status)}</p>
              </div>
              <p className='text-xs font-medium text-cream/30 tracking-widest uppercase'>
                © {new Date().getFullYear()} EnG Shiine
              </p>
              <p className='text-[10px] font-light text-cream/40'>{t(copy.rights)}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
