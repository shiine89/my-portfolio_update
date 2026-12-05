'use client';

import Reveal from '@/components/Reveal';
import { journey } from '@/lib/data';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id='experience' className='scroll-mt-28 py-24 bg-[#050505] relative overflow-hidden'>
      <div className='absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none' />
      <div className='absolute bottom-0 left-0 w-96 h-96 bg-accent/5 blur-[120px] rounded-full pointer-events-none' />

      <div className='mx-auto max-w-4xl px-6 relative z-10'>
        <Reveal>
          <div className='mb-20 text-center lg:text-left'>
            <p className='text-sm font-semibold uppercase tracking-widest text-accent/70'>Professional Path</p>
            <h2 className='mt-3 font-display text-5xl font-bold tracking-tighter text-white md:text-6xl'>
              Career <span className='text-gradient'>Evolution.</span>
            </h2>
            <p className='mt-4 max-w-2xl text-lg leading-relaxed text-white/50'>
              Two and a half decades of architecting systems, from bare-metal kernels to planetary-scale cloud infrastructure.
            </p>
          </div>
        </Reveal>

        <div ref={containerRef} className='relative'>
          {/* The Cinematic Vertical Line */}
          <div className='absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2'>
            <motion.div
              style={{ scaleY, originY: 0 }}
              className='absolute top-0 left-0 w-full h-full bg-accent shadow-[0_0_15px_#39ff14]'
            />
          </div>

          <div className='space-y-24'>
            {journey.map((j, i) => (
              <div key={j.year} className={`relative flex flex-col md:flex-row items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Timeline Dot */}
                <div className='absolute left-0 md:left-1/2 -translate-x-1/2 z-20'>
                  <div className='h-4 w-4 rounded-full bg-[#050505] border-2 border-accent shadow-[0_0_10px_#39ff14]' />
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'md:pr-16 text-right' : 'md:pl-16 text-left'}`}>
                  <Reveal delay={0.1}>
                    <div className='glass p-8 rounded-glass-lg border border-white/10 bg-[#0a0a0a]/60 backdrop-blur-xl hover:border-accent/30 transition-all duration-500 group relative overflow-hidden'>

                      {/* Legendary Engineering Detail: Debug Icon */}
                      <div className='absolute top-4 right-4 opacity-20 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#39ff14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className='animate-spin-slow'><path d="M12 2v4"/><path d="M12 18v4"/><path d="M4.93 4.93l2.83 2.83"/><path d="M16.24 16.24l2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="M4.93 19.07l2.83-2.83"/><path d="M16.24 7.76l2.83-2.83"/></svg>
                      </div>

                      {/* Veteran Context: Small "Log" detail */}
                      <div className={`flex ${i % 2 === 0 ? 'justify-end' : 'justify-start'} mb-3`}>
                        <span className='text-[9px] font-mono text-accent/40 bg-accent/5 px-2 py-0.5 rounded border border-accent/10'>
                          system.log: experience_initialized
                        </span>
                      </div>

                      <p className='font-display text-xl font-bold text-accent mb-2'>{j.year}</p>
                      <p className='text-white/70 leading-relaxed font-light group-hover:text-white transition-colors'>
                        {j.text}
                      </p>
                    </div>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
