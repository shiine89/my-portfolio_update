'use client';

import { motion } from 'framer-motion';
import Reveal from '@/components/Reveal';
import { testimonials } from '@/lib/data';

function initials(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);
}

export default function Testimonials() {
  return (
    <section className='mesh-bg py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <Reveal>
          <p className='text-sm font-semibold uppercase tracking-widest text-ink-400'>Testimonials</p>
          <h2 className='mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl'>
            Success Stories From Clients
          </h2>
        </Reveal>

        <div className='mt-12 grid gap-6 md:grid-cols-2'>
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 0.08} className='h-full'>
              <figure className='glass flex h-full flex-col rounded-glass p-7 shadow-lux-sm transition duration-500 hover:-translate-y-1 hover:shadow-lux'>
                <div className='flex gap-1' aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 + s * 0.08, type: 'spring', stiffness: 300, damping: 18 }}
                      className='text-lg text-accent'
                    >
                      ★
                    </motion.span>
                  ))}
                </div>
                <blockquote className='mt-4 flex-1 leading-relaxed text-ink-600'>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className='mt-6 flex items-center gap-3'>
                  <span className='flex h-11 w-11 items-center justify-center rounded-full bg-ink-900 font-display text-sm font-bold text-cream'>
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className='text-sm font-bold'>{t.name}</p>
                    <p className='text-xs text-ink-400'>{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className='glass mt-6 flex flex-col items-center justify-between gap-5 rounded-glass p-7 shadow-lux-sm sm:flex-row'>
            <div>
              <p className='font-display text-lg font-bold'>Video testimonials</p>
              <p className='mt-1 text-sm text-ink-600'>Hear directly from founders and teams I have worked with.</p>
            </div>
            <button
              type='button'
              className='group flex h-14 w-14 items-center justify-center rounded-full bg-ink-900 text-cream transition duration-300 hover:shadow-glow'
              aria-label='Play video testimonials'
            >
              <span className='ml-0.5 inline-block border-y-8 border-l-[14px] border-y-transparent border-l-white transition group-hover:border-l-accent' />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
