'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useReducedMotion } from 'framer-motion';

/**
 * Static backdrop with the same colours and light as the 3D scene. It is always
 * rendered underneath, so there is no layout shift or flash while WebGL loads,
 * and it is all that shows when WebGL is unavailable.
 */
function StaticBackdrop() {
  return (
    <div aria-hidden='true' className='absolute inset-0'>
      <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,#12463E_0%,#092A25_45%,#0B211E_100%)]' />
      <div className='absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(245,221,197,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(245,221,197,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_70%_60%,black,transparent_70%)]' />
    </div>
  );
}

// The 3D bundle (three.js + scene) loads only on the client, after the page is interactive.
const Hero3DContent = dynamic(() => import('./Hero3DContent'), { ssr: false, loading: () => null });

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function Hero3DScene() {
  const reduce = useReducedMotion() ?? false;
  const wrap = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(false);
  const [visible, setVisible] = useState(true);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    setSupported(hasWebGL());
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Stop rendering when the hero is scrolled away, so the GPU is idle elsewhere on the page.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className='pointer-events-none absolute inset-0 z-0' aria-hidden='true'>
      <StaticBackdrop />
      {supported && <Hero3DContent active={visible} reduceMotion={reduce} compact={compact} />}
    </div>
  );
}
