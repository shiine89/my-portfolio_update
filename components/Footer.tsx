'use client';

import Magnetic from '@/components/Magnetic';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { useLang, type T } from '@/lib/i18n';

const copy = {
  tagline: {
    en: 'Turning ideas into digital solutions.',
    so: 'Fikradaha oo loo beddelo xalal dijitaal ah.',
  },
  start: { en: 'Start a Project', so: 'Bilow Mashruuc' },
  status: { en: 'Available for new projects', so: 'Diyaar u ah mashaariic cusub' },
  rights: { en: 'All rights reserved.', so: 'Xuquuqda oo dhan way dhowran tahay.' },
} satisfies Record<string, T>;

// The brand motto stays in English in both languages.
const MOTTO = ['Design', 'Develop', 'Deliver'];

const links = [
  { label: 'GitHub', href: 'https://github.com/shiine89' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eng-shiine-5a716729a' },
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
          <div className='glass flex flex-col items-center justify-between gap-14 rounded-glass-lg px-6 py-14 shadow-lux border border-cream/10 backdrop-blur-3xl sm:px-10 lg:flex-row lg:gap-10 bg-[#14504B]/80 transition-all duration-500 hover:border-accent/30'>

            {/* Brand and motto. Sized like an H1 but marked up as h2: each page already has its own h1. */}
            <div className='flex flex-col items-center gap-5 text-center lg:items-start lg:text-left'>
              <p className='font-display text-2xl font-bold tracking-tighter text-cream'>
                EnG<span className='text-accent'>.</span>Shiine
                <span className='ml-3 inline-block h-2 w-2 rounded-full bg-accent motion-safe:animate-pulse' />
              </p>
              <h2 className='font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-copper-light xl:text-6xl'>
                {MOTTO.map((word, i) => (
                  <span key={word} className='block'>
                    {word}
                    {i < MOTTO.length - 1 && (
                      <span aria-hidden='true' className='text-cream'>
                        {' '}
                        ·
                      </span>
                    )}{' '}
                  </span>
                ))}
              </h2>
              <p className='max-w-xs text-xl font-medium leading-snug text-cream/85'>{t(copy.tagline)}</p>
            </div>

            {/* Socials & Navigation */}
            <div className='flex flex-col items-center gap-10'>
              <nav aria-label='Footer'>
                <ul className='flex max-w-md flex-wrap items-center justify-center gap-x-9 gap-y-3'>
                  {links.map((l) => (
                    <li key={l.label}>
                      <Magnetic>
                        <a
                          href={l.href}
                          className='group relative inline-flex min-h-[44px] items-center rounded-sm text-lg font-bold uppercase tracking-[0.12em] text-cream/80 transition-colors duration-200 hover:text-copper-light focus-visible:text-copper-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper-light'
                        >
                          {l.label}
                          <span
                            aria-hidden='true'
                            className='absolute inset-x-0 bottom-1.5 h-0.5 origin-left scale-x-0 bg-copper-light transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100'
                          />
                        </a>
                      </Magnetic>
                    </li>
                  ))}
                </ul>
              </nav>

              <Magnetic>
                <Link
                  href='/#contact'
                  className='inline-flex min-h-[52px] items-center rounded-full bg-bordo px-10 text-base font-bold uppercase tracking-widest text-cream transition-colors duration-200 hover:bg-bordo-light'
                >
                  {t(copy.start)}
                </Link>
              </Magnetic>
            </div>

            {/* Copyright & Status */}
            <div className='flex flex-col items-center gap-4 text-center lg:items-end lg:text-right'>
              <p className='flex max-w-[260px] items-center gap-3 text-lg font-bold leading-snug text-copper-light'>
                <span aria-hidden='true' className='h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400' />
                {t(copy.status)}
              </p>
              <p className='font-display text-3xl font-bold tracking-tight text-cream'>© {new Date().getFullYear()} EnG Shiine</p>
              <p className='max-w-[260px] text-lg text-cream/75'>{t(copy.rights)}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
