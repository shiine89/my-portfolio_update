'use client';

import React from 'react';
import Reveal from '@/components/Reveal';
import Magnetic from '@/components/Magnetic';

const services = [
  {
    title: 'Full-Stack Engineering',
    description: 'Building scalable, high-performance web applications from database architecture to pixel-perfect interfaces.',
    icon: '🚀',
  },
  {
    title: 'System Architecture',
    description: 'Designing robust distributed systems and cloud infrastructure optimized for speed and reliability.',
    icon: '🏗️',
  },
  {
    title: 'Creative Development',
    description: 'Merging technical rigor with immersive 3D visuals and cinematic interactions for a unique user experience.',
    icon: '🎨',
  },
  {
    title: 'Product Strategy',
    description: 'Translating business goals into technical roadmaps and scalable product features that drive growth.',
    icon: '📈',
  },
];

export default function Services() {
  return (
    <section id='services' className='scroll-mt-28 py-24 bg-[#1a1c1a] relative overflow-hidden'>
      <div className='absolute top-0 right-0 w-full h-full bg-accent/5 blur-[120px] pointer-events-none' />
      <div className='mx-auto max-w-6xl px-6 relative z-10'>
        <Reveal>
          <div className='mb-16 text-center lg:text-left'>
            <p className='text-sm font-semibold uppercase tracking-widest text-accent/70'>Services</p>
            <h2 className='mt-3 font-display text-4xl font-bold tracking-tighter text-white md:text-5xl'>
              What I Build For <span className='text-gradient'>Businesses.</span>
            </h2>
          </div>
        </Reveal>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className='glass group p-8 rounded-glass-lg border border-white/10 bg-[#242624]/60 backdrop-blur-xl hover:border-accent/40 transition-all duration-500 relative overflow-hidden'>
                <div className='absolute -right-4 -top-4 w-24 h-24 bg-accent/10 blur-2xl rounded-full group-hover:bg-accent/20 transition-colors duration-500' />
                <div className='relative z-10'>
                  <div className='text-4xl mb-4'>{s.icon}</div>
                  <h3 className='text-xl font-bold text-white group-hover:text-accent transition-colors'>{s.title}</h3>
                  <p className='mt-3 text-sm leading-relaxed text-white/60'>{s.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
