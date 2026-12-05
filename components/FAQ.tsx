'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from '@/components/Reveal';
import { faqs } from '@/lib/data';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className='py-24'>
      <div className='mx-auto max-w-3xl px-6'>
        <Reveal>
          <p className='text-center text-sm font-semibold uppercase tracking-widest text-ink-400'>FAQ</p>
          <h2 className='mt-3 text-center font-display text-3xl font-bold tracking-tight md:text-4xl'>
            Questions, Answered
          </h2>
        </Reveal>

        <div className='mt-12 space-y-4'>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className='glass overflow-hidden rounded-glass-sm shadow-lux-sm'>
                  <button
                    type='button'
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className='flex w-full items-center justify-between gap-4 px-6 py-5 text-left'
                  >
                    <span className='font-display text-base font-bold tracking-tight'>{f.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-900 text-lg leading-none text-white'
                      aria-hidden='true'
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                        className='overflow-hidden'
                      >
                        <p className='px-6 pb-6 leading-relaxed text-ink-600'>{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
