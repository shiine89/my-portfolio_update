'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

/**
 * A thin progress bar at the top while another page loads. It used to be a full-screen
 * curtain that hid the page until the next route arrived, which looked like the click
 * had done nothing whenever the route took a while; navigation is no longer delayed.
 */
export default function RouteCurtain() {
  const path = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => setLoading(false), [path]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || u.pathname === location.pathname) return;
      setLoading(true);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return (
    <motion.div
      aria-hidden='true'
      initial={false}
      animate={loading ? { scaleX: 0.85, opacity: 1 } : { scaleX: 1, opacity: 0 }}
      transition={loading ? { duration: 2.5, ease: [0.1, 0.6, 0.3, 1] } : { duration: 0.3, ease: 'easeIn' }}
      className='pointer-events-none fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-bordo-light'
    />
  );
}
