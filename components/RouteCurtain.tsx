'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

const ease = [0.76, 0, 0.24, 1] as const;

export default function RouteCurtain() {
  const path = usePathname();
  const router = useRouter();
  const [cover, setCover] = useState(false);

  useEffect(() => setCover(false), [path]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || u.pathname === location.pathname) return;
      e.preventDefault();
      setCover(true);
      setTimeout(() => router.push(u.pathname + u.search + u.hash), 750);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  return (
    <>
      <motion.div
        aria-hidden='true'
        initial={false}
        animate={{ scaleY: cover ? 1 : 0 }}
        transition={{ duration: cover ? 0.7 : 0, ease }}
        className={`fixed inset-0 z-[89] origin-bottom bg-accent ${cover ? '' : 'pointer-events-none'}`}
      />
      <motion.div
        aria-hidden='true'
        initial={false}
        animate={{ scaleY: cover ? 1 : 0 }}
        transition={{ duration: cover ? 0.7 : 0, delay: cover ? 0.08 : 0, ease }}
        className={`fixed inset-0 z-[90] origin-bottom bg-ink-900 ${cover ? '' : 'pointer-events-none'}`}
      />
    </>
  );
}
