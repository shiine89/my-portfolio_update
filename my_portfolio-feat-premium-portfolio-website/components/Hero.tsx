'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Magnetic from '@/components/Magnetic';

const badges = [
  { label: 'React', cls: '-left-4 top-10', delay: '0s' },
  { label: 'Next.js', cls: '-right-2 top-2', delay: '0.6s' },
  { label: 'Node.js', cls: '-left-8 top-1/2', delay: '1.2s' },
  { label: 'Python', cls: '-right-6 top-1/3', delay: '1.8s' },
  { label: 'AI', cls: 'left-10 -bottom-4', delay: '0.9s' },
  { label: 'UI/UX', cls: '-right-4 bottom-14', delay: '1.5s' },
  { label: 'Mobile Apps', cls: 'left-1/3 -top-4', delay: '0.3s' },
  { label: 'Cloud Systems', cls: 'right-1/4 -bottom-6', delay: '2.1s' },
];

const stats = [
  { value: '25+', label: 'Completed Projects' },
  { value: '12+', label: 'Happy Clients' },
  { value: '99%', label: 'Client Satisfaction' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 1.6 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section id='home' className='mesh-bg relative scroll-mt-28 overflow-hidden pb-24 pt-40'>
      <div className='pointer-events-none absolute inset-0' aria-hidden='true'>
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className='absolute h-1.5 w-1.5 animate-float-slow rounded-full bg-accent/40'
            style={{ left: `${(i * 7 + 5) % 95}%`, top: `${(i * 13 + 8) % 90}%`, animationDelay: `${i * 0.7}s` }}
          />
        ))}
      </div>

      <div className='relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-2'>
        <motion.div variants={container} initial='hidden' animate='show'>
          <motion.p variants={fadeUp} className='inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-ink-600'>
            <span className='h-2 w-2 animate-pulse rounded-full bg-accent' />
            Available for freelance projects
          </motion.p>

          <motion.h1 variants={fadeUp} className='mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl xl:text-6xl'>
            <span className='text-gradient'>EnG Shiine</span>
            <br />
            Builds Premium Digital Products, Modern Applications, and Intelligent Software Systems.
          </motion.h1>

          <motion.p variants={fadeUp} className='mt-6 max-w-xl text-lg leading-relaxed text-ink-600'>
            I help startups, businesses, and organizations transform ideas into scalable digital products through modern
            engineering, product design, and AI-powered solutions.
          </motion.p>

          <motion.div variants={fadeUp} className='mt-8 flex flex-wrap gap-3'>
            <Magnetic>
              <Link
                href='/#projects'
                className='inline-block rounded-full bg-ink-900 px-7 py-3.5 text-sm font-semibold text-white transition duration-300 hover:shadow-glow'
              >
                View Case Studies
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href='/#contact'
                className='glass inline-block rounded-full px-7 py-3.5 text-sm font-semibold text-ink-900 transition duration-300 hover:bg-white'
              >
                Book a Discovery Call
              </Link>
            </Magnetic>
          </motion.div>

          <motion.div variants={fadeUp} className='mt-12 flex flex-wrap gap-8 border-t border-ink-900/10 pt-8'>
            {stats.map((s) => (
              <div key={s.label}>
                <p className='font-display text-2xl font-bold'>{s.value}</p>
                <p className='mt-1 text-sm text-ink-400'>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 1.8, ease: 'easeOut' }}
          className='relative mx-auto w-full lg:max-w-lg xl:max-w-xl'
        >
          <div className='glass animate-float rounded-glass-lg p-2 shadow-lux'>
            <div className='relative aspect-[3/4] h-[500px] w-full overflow-hidden rounded-glass lg:h-[600px] xl:h-[700px]'>
              <img
                src='/me.jpeg'
                alt='EnG Shiine'
                className='h-full w-full object-cover'
              />
            </div>
          </div>

          {badges.map((b) => (
            <span
              key={b.label}
              className={`glass-strong absolute ${b.cls} animate-float rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-lux-sm`}
              style={{ animationDelay: b.delay }}
            >
              {b.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
