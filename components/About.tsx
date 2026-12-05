'use client';

import React from 'react';
import Reveal from '@/components/Reveal';
import { journey } from '@/lib/data';

export default function About() {
  const stats = [
    { label: 'Projects Delivered', value: '25+' },
    { label: 'Clients Served', value: '12+' },
    { label: 'Years Experience', value: '3+' },
    { label: 'Client Satisfaction', value: '99%' },
  ];

  return (
    <section id='about' className='scroll-mt-28 py-24 bg-[#1a1c1a] relative overflow-hidden'>
      <div className='absolute top-0 left-0 w-full h-full bg-accent/5 blur-[120px] pointer-events-none' />
      <div className='mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2 relative z-10'>
        <div className='flex flex-col justify-center'>
          <Reveal>
            <p className='text-sm font-semibold uppercase tracking-widest text-accent/70'>About</p>
            <h2 className='mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl'>
              The Engineer Behind The Products
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className='mt-6 leading-relaxed text-white/60'>
              I am a product-minded engineer. Before writing a line of code, I ask what business problem we are actually
              solving, who feels the pain, and what success looks like in numbers. That mindset has shaped everything I
              build, from real estate marketplaces to AI analytics platforms.
            </p>
            <p className='mt-4 leading-relaxed text-white/60'>
              My work spans the entire product lifecycle: research, UX, interface design, system architecture, databases,
              APIs and machine learning. Owning the full stack means there are no hand-off gaps, decisions stay coherent
              from whiteboard to production.
            </p>
            <p className='mt-4 leading-//relaxed text-white/60'>
              I am happiest at the intersection of engineering rigor and product innovation: turning ambiguous ideas into
              scalable systems that real businesses depend on every day.
            </p>
          </Reveal>

          {/* Added Stats Section as requested */}
          <Reveal delay={0.2}>
            <div className='mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4'>
              {stats.map((s) => (
                <div key={s.label} className='glass p-4 rounded-glass-sm border border-white/10 text-center'>
                  <p className='text-2xl font-bold text-accent'>{s.value}</p>
                  <p className='text-[10px] uppercase tracking-tighter text-white/40'>{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className='mt-8 flex flex-wrap gap-2'>
              {['Problem-Solving', 'Product Thinking', 'Engineering Mindset', 'Business Understanding', 'Innovation'].map((t) => (
                <span key={t} className='glass rounded-full px-4 py-1.5 text-xs font-semibold text-white/80 border border-white/10'>
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className='relative'>
          <div className='absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-accent via-white/10 to-transparent' aria-hidden='true' />
          <ul className='space-y-8'>
            {journey.map((j, i) => (
              <Reveal key={j.year} delay={i * 0.1}>
                <li className='relative pl-10'>
                  <span className='absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-accent shadow-glow' />
                  <p className='font-display text-sm font-bold text-accent'>{j.year}</p>
                  <p className='mt-1 leading-relaxed text-white/60'>{j.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
