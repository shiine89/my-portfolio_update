'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className='fixed inset-0 z-[100] flex items-center justify-center bg-white'
          aria-hidden='true'
        >
          <div className='text-center'>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className='font-display text-3xl font-bold tracking-tight text-ink-900'
            >
              EnG Shiine
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
              className='mx-auto mt-4 h-1 w-40 origin-left rounded-full bg-accent'
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
