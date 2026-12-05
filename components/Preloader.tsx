'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion } from 'framer-motion';

const NAME = 'EnG Shiine';
const ease = [0.76, 0, 0.24, 1] as const;

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [n, setN] = useState(0);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const c = animate(0, 100, {
      duration: 1.9,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () =>
        setTimeout(() => {
          setDone(true);
          document.body.style.overflow = '';
        }, 250),
    });
    return () => {
      c.stop();
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.01, delay: 1.2 }}
          className='fixed inset-0 z-[100]'
          aria-hidden='true'
        >
          <motion.div
            exit={{ y: '-100%' }}
            transition={{ duration: 1, ease }}
            className='absolute inset-x-0 top-0 h-1/2 bg-white'
          />
          <motion.div
            exit={{ y: '100%' }}
            transition={{ duration: 1, ease }}
            className='absolute inset-x-0 bottom-0 h-1/2 bg-white'
          />
          <motion.div
            exit={{ opacity: 0, scale: 1.08, filter: 'blur(8px)' }}
            transition={{ duration: 0.45 }}
            className='absolute inset-0 flex items-center justify-center'
          >
            <div className='text-center'>
              <p className='flex justify-center overflow-hidden pb-2 font-display text-4xl font-bold tracking-tight text-ink-900 md:text-6xl'>
                {NAME.split('').map((ch, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: '110%', rotate: 6 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className='inline-block'
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </motion.span>
                ))}
              </p>
              <div className='mx-auto mt-5 h-1 w-48 overflow-hidden rounded-full bg-ink-900/10 md:w-64'>
                <div
                  className='h-full origin-left rounded-full bg-accent shadow-glow'
                  style={{ transform: `scaleX(${n / 100})` }}
                />
              </div>
              <p className='mt-4 font-display text-sm font-semibold tabular-nums tracking-widest text-ink-400'>
                {String(n).padStart(3, '0')}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
