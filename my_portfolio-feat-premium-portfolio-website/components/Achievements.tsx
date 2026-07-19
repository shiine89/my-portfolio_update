'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import Reveal from '@/components/Reveal';

const items = [
  { to: 25, suffix: '+', label: 'Projects Delivered' },
  { to: 12, suffix: '+', label: 'Clients Served' },
  { to: 3, suffix: '+', label: 'Years Experience' },
  { to: 99, suffix: '%', label: 'Client Satisfaction' },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  return (
    <section className='py-12'>
      <div className='mx-auto max-w-6xl px-6'>
        <Reveal>
          <div className='glass grid grid-cols-2 gap-8 rounded-glass-lg p-10 shadow-lux-sm md:grid-cols-4'>
            {items.map((it) => (
              <div key={it.label} className='text-center'>
                <p className='font-display text-4xl font-bold tracking-tight md:text-5xl'>
                  <Counter to={it.to} suffix={it.suffix} />
                </p>
                <p className='mt-2 text-sm text-ink-400'>{it.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
