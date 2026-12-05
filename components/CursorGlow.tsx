'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);

  // Smoother, more cinematic lag for the glow
  const glowX = useSpring(x, { stiffness: 80, damping: 25 });
  const glowY = useSpring(y, { stiffness: 80, damping: 25 });

  // Snappier, precise movement for the dot
  const dotX = useSpring(x, { stiffness: 500, damping: 35 });
  const dotY = useSpring(y, { stiffness: 500, damping: 35 });
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) =>
      setHover(!!(e.target as HTMLElement).closest?.('a,button,[role=button],input,textarea,summary,article.group'));
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    window.addEventListener('mousedown', dn);
    window.addEventListener('mouseup', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      window.removeEventListener('mousedown', dn);
      window.removeEventListener('mouseup', up);
    };
  }, [x, y]);

  return (
    <div className='pointer-events-none fixed inset-0 z-[60] hidden lg:block' aria-hidden='true'>
      <motion.div
        style={{ x: glowX, y: glowY }}
        animate={{
          scale: hover ? 1.4 : 1,
          opacity: hover ? 0.4 : 0.2,
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className='absolute -ml-40 -mt-40 h-80 w-80 rounded-full bg-accent/20 blur-3xl'
      />
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: down ? 0.7 : hover ? 4 : 1,
          backgroundColor: hover ? 'rgba(var(--accent-rgb), 0.2)' : 'rgba(255, 255, 255, 0.7)',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className={`absolute -ml-1.5 -mt-1.5 h-3 w-3 rounded-full border border-accent`}
      />
    </div>
  );
}
