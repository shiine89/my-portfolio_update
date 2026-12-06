'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageToggle, useLang, type T } from '@/lib/i18n';

const links: Array<{ label: T; id: string }> = [
  { label: { en: 'Home', so: 'Bogga Hore' }, id: 'home' },
  { label: { en: 'About', so: 'Ku Saabsan' }, id: 'about' },
  { label: { en: 'Services', so: 'Adeegyada' }, id: 'services' },
  { label: { en: 'Projects', so: 'Mashaariicda' }, id: 'projects' },
  { label: { en: 'Experience', so: 'Khibradda' }, id: 'experience' },
  { label: { en: 'Blog', so: 'Maqaallo' }, id: 'blog' },
  { label: { en: 'Contact', so: 'Xiriir' }, id: 'contact' },
];

const copy = {
  resume: { en: 'Resume', so: 'CV' },
  talk: { en: "Let's Talk", so: 'Aan Wada Hadalno' },
  menu: { en: 'Toggle menu', so: 'Fur/xir menu-ga' },
} satisfies Record<string, T>;

export default function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [active, setActive] = useState('home');

  // On a case study or article page there are no sections to observe, so highlight the parent.
  useEffect(() => {
    if (pathname.startsWith('/projects/')) setActive('projects');
    else if (pathname.startsWith('/blog/')) setActive('blog');
  }, [pathname]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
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
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-glass border px-4 py-2.5 transition-all duration-500 ${
          scrolled
            ? 'border-cream/15 bg-forest-800/90 shadow-lux-sm backdrop-blur-xl'
            : 'border-cream/10 bg-forest-800/60 backdrop-blur-xl'
        }`}
        aria-label='Main navigation'
      >
        <Link href='/#home' className='shrink-0 font-display text-lg font-bold tracking-tight text-cream'>
          EnG<span className='text-accent'>.</span>Shiine
          <span className='ml-1.5 inline-block h-2 w-2 rounded-full bg-accent' />
        </Link>

        <ul className='hidden items-center gap-1 lg:flex'>
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <Link
                  href={`/#${l.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative block rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                    isActive ? 'text-forest-900' : 'text-cream/80 hover:bg-cream/10 hover:text-cream'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId='nav-pill'
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className='absolute inset-0 rounded-full bg-cream shadow-lux-sm'
                    />
                  )}
                  <span className='relative'>{t(l.label)}</span>
                  {!isActive && (
                    <span className='absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-accent transition-transform duration-200 ease-out group-hover:scale-x-100' />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className='hidden items-center gap-2 lg:flex'>
          <LanguageToggle />
          <a
            href='#'
            className='rounded-full border border-cream/20 px-4 py-2 text-sm font-semibold text-cream transition-colors duration-200 hover:border-cream/40 hover:bg-cream/10'
          >
            {t(copy.resume)}
          </a>
          <Link
            href='/#contact'
            className='rounded-full bg-bordo px-4 py-2 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-bordo-light'
          >
            {t(copy.talk)}
          </Link>
        </div>

        <div className='flex items-center gap-2 lg:hidden'>
          <LanguageToggle />
          <button
            aria-label={t(copy.menu)}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className='flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full transition-colors hover:bg-cream/10'
          >
            <span className={`h-0.5 w-5 rounded bg-cream transition ${open ? 'translate-y-1 rotate-45' : ''}`} />
            <span className={`h-0.5 w-5 rounded bg-cream transition ${open ? '-translate-y-1 -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.15, ease: 'easeIn' } }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className='mx-auto mt-2 max-w-6xl rounded-glass border border-cream/15 bg-forest-800/95 p-4 shadow-lux-sm backdrop-blur-xl lg:hidden'
          >
            <ul className='flex flex-col gap-1'>
              {links.map((l) => (
                <li key={l.id}>
                  <Link
                    href={`/#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                      active === l.id ? 'bg-cream text-forest-900' : 'text-cream/85 hover:bg-cream/10 hover:text-cream'
                    }`}
                  >
                    {t(l.label)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className='mt-3 flex gap-2 border-t border-cream/10 pt-3'>
              <a
                href='#'
                className='flex-1 rounded-full border border-cream/20 px-4 py-3 text-center text-sm font-semibold text-cream hover:bg-cream/10'
              >
                {t(copy.resume)}
              </a>
              <Link
                href='/#contact'
                onClick={() => setOpen(false)}
                className='flex-1 rounded-full bg-bordo px-4 py-3 text-center text-sm font-semibold text-cream hover:bg-bordo-light'
              >
                {t(copy.talk)}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
