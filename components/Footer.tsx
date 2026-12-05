'use client';

import Magnetic from '@/components/Magnetic';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

const links = [
  { label: 'GitHub', href: 'https://github.com/shiine89' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Behance', href: '#' },
  { label: 'Email', href: 'mailto:Abdilaahishiine9@gmail.com' },
  { label: 'Resume', href: '#' },
];

export default function Footer() {
  return (
    <footer className='px-4 pb-12 pt-24 relative bg-[#1a1c1a] overflow-hidden'>
      {/* Cinematic background accents */}
      <div className='absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-accent/10 blur-[120px] rounded-full pointer-events-none' />
      <div className='absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none' />

      <div className='mx-auto max-w-7xl relative z-10'>
        <Reveal>
          <div className='glass flex flex-col items-center justify-between gap-12 rounded-glass-lg px-10 py-16 shadow-lux border border-white/10 backdrop-blur-3xl sm:flex-row bg-[#242624]/80 transition-all duration-500 hover:border-accent/30'>

            {/* Brand Section */}
            <div className='flex flex-col items-center sm:items-start gap-4'>
              <div className='flex items-center gap-3'>
                <p className='font-display text-3xl font-bold tracking-tighter text-white'>
                  EnG<span className='text-accent'>.</span>Shiine
                  <span className='ml-3 inline-block h-2 w-2 rounded-full bg-accent animate-pulse' />
                </p>
              </div>
              <p className='text-sm text-white/50 max-w-xs text-center sm:text-left leading-relaxed font-light'>
                Architecting high-performance digital experiences with engineering rigor and creative innovation.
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
                          className='text-xs font-bold uppercase tracking-[0.2em] text-white/40 transition-all duration-300 hover:text-accent hover:scale-110 inline-block'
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
                  className='rounded-full bg-white px-10 py-4 text-xs font-bold text-black transition-all duration-300 hover:bg-accent hover:shadow-glow hover:scale-105 uppercase tracking-widest'
                >
                  Initialize Project
                </Link>
              </Magnetic>
            </div>

            {/* Copyright & Status */}
            <div className='flex flex-col items-center sm:items-end gap-3'>
              <div className='flex items-center gap-2 mb-1'>
                <span className='h-1.5 w-1.5 rounded-full bg-accent' />
                <p className='text-[10px] font-mono text-accent/60 uppercase tracking-tighter'>
                  System Status: Optimal
                </p>
              </div>
              <p className='text-xs font-medium text-white/30 tracking-widest uppercase'>
                © {new Date().getFullYear()} EnG Shiine
              </p>
              <p className='text-[10px] text-white/20 font-light italic'>
                Engineered with Astra-level precision.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
