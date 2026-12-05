'use client';

import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

export default function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({
      x: (e.clientX - r.left - r.width / 2) * 0.45, // Increased from 0.25 for stronger attraction
      y: (e.clientY - r.top - r.height / 2) * 0.45, // Increased from 0.25 for stronger attraction
    });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{
        type: 'spring',
        stiffness: 300, // Increased for snappier response
        damping: 20,    // Adjusted for a cleaner, less-bouncy return
        mass: 0.8       // Lighter mass for faster acceleration
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
