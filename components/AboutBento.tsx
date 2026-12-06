'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import Reveal from '@/components/Reveal';
import { journey } from '@/lib/data';
import { useLang } from '@/lib/i18n';

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2,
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

export default function AboutBento() {
  const { t } = useLang();
  const stats = [
    { to: 18, suffix: '+', label: 'Projects Delivered' },
    { to: 12, suffix: '+', label: 'Clients Served' },
    { to: 3, suffix: '+', label: 'Years Experience' },
    { to: 99, suffix: '%', label: 'Client Satisfaction' },
  ];

  return (
    <section id='about' className='scroll-mt-28 py-24 bg-[#051816] text-cream relative overflow-hidden'>
      {/* Ambient Depth Lighting */}
      <div className='absolute -top-24 left-1/4 w-96 h-96 bg-accent/5 blur-[120px] rounded-full pointer-events-none' />
      <div className='absolute bottom-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none' />

      <div className='mx-auto max-w-7xl px-6 relative z-10'>
        <Reveal>
          <div className='mb-16 text-center lg:text-left'>
            <div className='inline-flex items-center gap-2 rounded-full bg-cream/5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-cream/40 border border-cream/10 mb-6'>
              <span className='relative flex h-2 w-2'>
                <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75'></span>
                <span className='relative inline-flex rounded-full h-2 w-2 bg-accent'></span>
              </span>
              Professional Identity
            </div>
            <h2 className='font-display text-5xl font-bold tracking-tighter md:text-6xl lg:text-7xl leading-[1.1]'>
              The Engineer Behind <br />
              <span className='text-gradient'>The Products.</span>
            </h2>
          </div>
        </Reveal>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-4 md:grid-rows-3'>
          {/* Main Bio Card - Obsidian Style */}
          <Reveal className='md:col-span-2 md:row-span-2'>
            <div className='glass h-full rounded-glass-lg p-10 shadow-lux flex flex-col justify-between border border-cream/10 bg-[#082422]/60 backdrop-blur-2xl hover:border-accent/30 transition-all duration-500'>
              <div className="space-y-6">
                <p className='text-lg leading-relaxed text-cream/70 font-light'>
                  I am a product-minded engineer. Before writing a line of code, I ask what business problem we are actually
                  solving, who feels the pain, and what success looks like in numbers.
                </p>
                <p className='text-lg leading-relaxed text-cream/70 font-light'>
                  My work spans the entire product lifecycle: research, UX, interface design, system architecture, databases,
                  APIs and machine learning. Owning the full stack means there are no hand-off gaps.
                </p>
                <p className='text-lg leading-relaxed text-cream/90 font-medium'>
                  I am happiest at the intersection of engineering rigor and product innovation.
                </p>
              </div>
              <div className='mt-10 flex flex-wrap gap-3'>
                {['Problem-Solving', 'Product Thinking', 'Engineering Mindset', 'Innovation'].map((t) => (
                  <span key={t} className='rounded-full bg-cream/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cream/60 border border-cream/10 hover:bg-cream-100/10 hover:text-accent transition-colors'>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Stat Cards - Graphite Style */}
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div className='glass h-full rounded-glass-lg p-6 shadow-lux-sm flex flex-col items-center justify-center text-center border border-cream/10 bg-[#082422]/40 backdrop-blur-md hover:bg-cream/10 transition-all duration-300'>
                <p className='font-display text-3xl font-bold tracking-tight md:text-4xl text-cream'>
                  <Counter to={stat.to} suffix={stat.suffix} />
                </p>
                <p className='mt-2 text-[10px] font-bold uppercase tracking-widest text-cream/40'>{stat.label}</p>
              </div>
            </Reveal>
          ))}

          {/* Journey Cards - Elite Timeline */}
          {journey.slice(0, 3).map((j, i) => (
            <Reveal key={`${j.year}-${i}`} delay={i * 0.1}>
              <div className={`glass rounded-glass-lg p-6 shadow-lux-sm border border-cream/10 bg-[#082422]/40 backdrop-blur-md hover:border-accent/20 transition-all duration-300 ${i === 0 ? 'md:col-span-2' : 'md:col-span-1'}`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className='h-1.5 w-1.5 rounded-full bg-accent' />
                  <p className='font-display text-sm font-bold text-accent uppercase tracking-widest'>{j.year}</p>
                </div>
                <p className='text-sm leading-relaxed text-cream/60'>{t(j.text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
