'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Services', href: '/#services' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Blog', href: '/#blog' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.href.replace('/#', ''));
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 2.6, ease: 'easeOut' }}
      className='fixed inset-x-0 top-4 z-50 px-4'
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-glass px-5 py-3 transition-all duration-500 ${
          scrolled ? 'glass-strong shadow-lux-sm' : 'glass'
        }`}
        aria-label='Main navigation'
      >
        <Link href='/#home' className='font-display text-lg font-bold tracking-tight'>
          EnG<span className='text-ink-400'>.</span>Shiine
          <span className='ml-1.5 inline-block h-2 w-2 rounded-full bg-accent shadow-glow' />
        </Link>

        <ul className='hidden items-center gap-1 lg:flex'>
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className='relative rounded-full px-3.5 py-2 text-sm font-medium text-ink-600 transition hover:bg-white/70 hover:text-ink-900'
              >
                {active === l.href.replace('/#', '') && (
                  <motion.span
                    layoutId='nav-pill'
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className='absolute inset-0 rounded-full bg-white/80 shadow-lux-sm'
                  />
                )}
                <span className='relative'>{l.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className='hidden items-center gap-2 lg:flex'>
          <a
            href='#'
            className='rounded-full border border-ink-900/10 bg-white/40 px-4 py-2 text-sm font-semibold text-ink-900 transition hover:bg-white'
          >
            Resume
          </a>
          <Link
            href='/#contact'
            className='rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-glow'
          >
            Let&apos;s Talk
          </Link>
        </div>

        <button
          aria-label='Toggle menu'
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className='flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full lg:hidden'
        >
          <span className={`h-0.5 w-5 rounded bg-ink-900 transition ${open ? 'translate-y-1 rotate-45' : ''}`} />
          <span className={`h-0.5 w-5 rounded bg-ink-900 transition ${open ? '-translate-y-1 -rotate-45' : ''}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className='glass-strong mx-auto mt-2 max-w-6xl rounded-glass p-4 shadow-lux-sm lg:hidden'
          >
            <ul className='flex flex-col gap-1'>
              {links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className='block rounded-2xl px-4 py-2.5 text-sm font-medium text-ink-600 transition hover:bg-white hover:text-ink-900'
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className='mt-3 flex gap-2 border-t border-ink-900/5 pt-3'>
              <a href='#' className='flex-1 rounded-full border border-ink-900/10 px-4 py-2.5 text-center text-sm font-semibold'>
                Resume
              </a>
              <Link
                href='/#contact'
                onClick={() => setOpen(false)}
                className='flex-1 rounded-full bg-ink-900 px-4 py-2.5 text-center text-sm font-semibold text-white'
              >
                Let&apos;s Talk
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
