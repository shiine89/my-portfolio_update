'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, .group')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <div className='fixed inset-0 pointer-events-none z-[9999] overflow-hidden'>
      {/* The Main Cursor Dot */}
      <motion.div
        className='absolute w-2 h-2 bg-accent rounded-full'
        animate={{ x: mousePosition.x - 1, y: mousePosition.y - 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300, mass: 0.5 }}
      />

      {/* The Zoom/Glow Ring */}
      <motion.div
        className={`absolute rounded-full border border-accent/50 bg-accent/10 backdrop-blur-sm transition-all duration-300 ${
          isHovering ? 'w-12 h-12' : 'w-6 h-6'
        }`}
        animate={{ x: mousePosition.x - (isHovering ? 24 : 12), y: mousePosition.y - (isHovering ? 24 : 12) }}
        transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.8 }}
      />
    </div>
  );
}
