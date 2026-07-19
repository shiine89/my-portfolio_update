'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const glowX = useSpring(x, { stiffness: 120, damping: 22 });
  const glowY = useSpring(y, { stiffness: 120, damping: 22 });
  const dotX = useSpring(x, { stiffness: 700, damping: 45 });
  const dotY = useSpring(y, { stiffness: 700, damping: 45 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return (
    <div className='pointer-events-none fixed inset-0 z-[60] hidden lg:block' aria-hidden='true'>
      <motion.div
        style={{ x: glowX, y: glowY }}
        className='absolute -ml-40 -mt-40 h-80 w-80 rounded-full bg-accent/15 blur-3xl'
      />
      <motion.div
        style={{ x: dotX, y: dotY }}
        className='absolute -ml-1.5 -mt-1.5 h-3 w-3 rounded-full border border-accent bg-white/70'
      />
    </div>
  );
}
