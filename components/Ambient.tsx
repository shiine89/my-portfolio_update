'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function Ambient() {
  const { scrollYProgress } = useScroll();
  const up = useTransform(scrollYProgress, [0, 1], ['0vh', '-70vh']);
  const down = useTransform(scrollYProgress, [0, 1], ['0vh', '50vh']);
  const side = useTransform(scrollYProgress, [0, 1], ['0vw', '14vw']);
  return (
    <div className='pointer-events-none fixed inset-0 -z-10 overflow-hidden' aria-hidden='true'>
      <motion.div style={{ y: up, x: side }} className='absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl' />
      <motion.div style={{ y: down }} className='absolute -right-24 top-1/2 h-[480px] w-[480px] rounded-full bg-sky-300/15 blur-3xl' />
      <motion.div style={{ y: up }} className='absolute left-1/3 top-3/4 h-[360px] w-[360px] rounded-full bg-violet-300/10 blur-3xl' />
    </div>
  );
}
