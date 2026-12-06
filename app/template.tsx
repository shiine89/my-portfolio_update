'use client';

import { motion, useReducedMotion } from 'framer-motion';

// Each page fades and rises in. There is no full-screen cover any more, so content is
// never hidden behind an overlay while the page loads.
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
