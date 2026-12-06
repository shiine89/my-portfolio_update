'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Hero3DScene from '@/components/Hero3DScene';
import { useLang, type T } from '@/lib/i18n';

const copy = {
  eyebrow: { en: 'Full-Stack Software Engineer · Web & Mobile', so: 'Injineer Software Full-Stack · Web & Moobayl' },
  tagline: { en: 'Engineering Digital Products That Scale.', so: 'Dhisidda Alaab Dijitaal Ah Oo Kori Karta.' },
  intro: {
    en: 'I architect, engineer, and deliver high-performance web platforms, mobile applications, and scalable software systems — transforming complex ideas into reliable digital products.',
    so: 'Waxaan naqshadeeyaa, dhisaa oo daah-furaa madallo web ah oo awood sare leh, apps moobayl, iyo nidaamyo software oo kori kara — anigoo fikradaha adag u beddelaya alaab dijitaal ah oo la isku halleyn karo.',
  },
  primary: { en: 'Explore My Work', so: 'Eeg Shaqadayda' },
  secondary: { en: "Let's Build Together", so: 'Aan Wada Dhisno' },
  available: { en: 'Available for new projects', so: 'Diyaar u ah mashaariic cusub' },
  specialtiesLabel: { en: 'Technical specialties', so: 'Takhasusyada farsamo' },
} satisfies Record<string, T>;

const specialties: T[] = [
  { en: 'Full-Stack Engineering', so: 'Injineerinka Full-Stack' },
  { en: 'Mobile Development', so: 'Horumarinta Moobaylka' },
  { en: 'System Architecture', so: 'Qaab-dhismeedka Nidaamka' },
  { en: 'UI/UX', so: 'UI/UX' },
  { en: 'API Engineering', so: 'Injineerinka API' },
];

// The preloader lifts at ≈2.4s; the entrance starts as it does so it is actually seen.
const ENTRANCE_DELAY = 2.3;
const easeOut = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: ENTRANCE_DELAY } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const fade = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const reduce = useReducedMotion();
  const { t } = useLang();

  return (
    <section
      ref={ref}
      id='home'
      aria-labelledby='hero-title'
      className='relative flex min-h-[100svh] scroll-mt-28 items-center overflow-hidden bg-pine-deep pb-14 pt-28 text-cream lg:pt-24'
    >
      <Hero3DScene />

      {/* Keeps the copy readable over the scene: solid on the left, clear on the right. */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 bg-gradient-to-b from-pine-deep/70 via-pine-deep/55 to-pine-deep/90 lg:bg-[linear-gradient(90deg,#0B211E_0%,rgba(11,33,30,0.92)_36%,rgba(11,33,30,0.45)_50%,transparent_62%)]'
      />
      <div aria-hidden='true' className='pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-pine-deep to-transparent' />

      <div className='relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]'>
        <motion.div
          variants={container}
          initial={reduce ? 'show' : 'hidden'}
          animate='show'
          style={{ y: reduce ? 0 : textY, opacity: fade }}
        >
          <motion.p
            variants={fadeUp}
            className='text-xs font-bold uppercase tracking-[0.2em] text-cream/85 sm:text-[13px]'
          >
            {t(copy.eyebrow)}
          </motion.p>

          <h1 id='hero-title' className='mt-5 font-display font-bold tracking-tight'>
            <motion.span variants={fadeUp} className='block text-4xl text-cream sm:text-5xl lg:text-[3.5rem]'>
              EnG. Shiine
            </motion.span>{' '}
            <motion.span
              variants={fadeUp}
              className='mt-3 block text-balance text-[2.1rem] leading-[1.1] text-cream sm:text-5xl lg:text-[3.6rem]'
            >
              {t(copy.tagline)}
            </motion.span>
          </h1>

          <motion.p variants={fadeUp} className='mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg'>
            {t(copy.intro)}
          </motion.p>

          <motion.div variants={fadeUp} className='mt-8 flex flex-wrap gap-3'>
            <Link
              href='/#projects'
              className='group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-bordo px-7 text-sm font-bold text-cream shadow-lux-sm transition-colors duration-200 hover:bg-bordo-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream'
            >
              {t(copy.primary)}
              <span aria-hidden='true' className='transition-transform duration-200 ease-out group-hover:translate-x-1'>
                →
              </span>
            </Link>
            <Link
              href='/#contact'
              className='inline-flex min-h-[48px] items-center rounded-full border border-cream/30 px-7 text-sm font-bold text-cream transition-colors duration-200 hover:border-cream/60 hover:bg-cream/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream'
            >
              {t(copy.secondary)}
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className='mt-10 border-t border-cream/15 pt-6'>
            <h2 className='sr-only'>{t(copy.specialtiesLabel)}</h2>
            <ul className='flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-cream/75'>
              {specialties.map((s, i) => (
                <li key={s.en} className='flex items-center gap-2'>
                  {i > 0 && (
                    <span aria-hidden='true' className='text-copper'>
                      •
                    </span>
                  )}
                  {t(s)}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Portrait: framed and lit to sit inside the scene. It follows scroll, never the cursor. */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: ENTRANCE_DELAY + 0.2, ease: easeOut }}
          style={{ y: reduce ? 0 : portraitY }}
          className='relative mx-auto w-full max-w-[360px] sm:max-w-[390px] lg:ml-0 xl:max-w-[410px]'
        >
          {/* Warm key light behind the frame separates the portrait from the scene. */}
          <div
            aria-hidden='true'
            className='absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(192,131,90,0.35),rgba(245,221,197,0.08)_55%,transparent)] blur-2xl'
          />
          <div className='relative rounded-[30px] bg-gradient-to-br from-copper-light/80 via-cream/15 to-copper/40 p-[1.5px] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]'>
            <div className='relative overflow-hidden rounded-[29px] bg-pine'>
              <img
                src='/me.jpeg'
                alt='EnG. Shiine, Full-Stack Software Engineer'
                width={823}
                height={1080}
                className='aspect-[4/5] h-auto w-full object-cover object-top lg:max-h-[min(64vh,560px)]'
              />
              {/* Rim light and floor shade blend the photo into the scene's lighting. */}
              <div
                aria-hidden='true'
                className='pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(245,221,197,0.10)_0%,transparent_35%),linear-gradient(to_top,rgba(9,42,37,0.85)_0%,transparent_38%)]'
              />
              <div className='absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-cream/20 bg-pine-deep/70 px-3.5 py-2 text-xs font-semibold text-cream backdrop-blur-md'>
                <span className='relative flex h-2 w-2'>
                  <span className='absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping' />
                  <span className='relative inline-flex h-2 w-2 rounded-full bg-emerald-400' />
                </span>
                {t(copy.available)}
              </div>
            </div>
          </div>
          {/* Contact shadow under the frame. */}
          <div aria-hidden='true' className='mx-auto mt-4 h-6 w-3/4 rounded-[50%] bg-black/45 blur-xl' />
        </motion.div>
      </div>
    </section>
  );
}
