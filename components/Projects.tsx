'use client';

import React from 'react';
import Reveal from '@/components/Reveal';
import { projects } from '@/lib/data';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import Magnetic from '@/components/Magnetic';

function ProjectCard({ p, index }: { p: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2));
    y.set((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2));
  };

  return (
    <Reveal key={p.slug} delay={index * 0.1}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { x.set(0); y.set(0); }}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        className='group relative h-full w-full'
      >
        <div className='glass flex h-full flex-col overflow-hidden rounded-glass border border-white/10 shadow-lux-sm transition-all duration-500 hover:border-accent/40 hover:shadow-glow bg-[#242624]/80'>

          {/* Status pulse */}
          <div className='absolute right-4 top-4 z-20 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 backdrop-blur-md border border-white/10'>
            <span className='h-1.5 w-1.5 rounded-full bg-accent animate-pulse' />
            <span className='text-[8px] font-mono uppercase tracking-tighter text-white/60'>Production Ready</span>
          </div>

          <div className={`relative h-64 overflow-hidden bg-gradient-to-br ${p.gradient}`}>
            <img src={p.image} alt={p.name} className='h-full w-full object-cover transition duration-700 group-hover:scale-110' loading='lazy' />
            <div className='absolute inset-0 bg-gradient-to-t from-[#1a1c1a] via-transparent to-transparent opacity-80' />

            {/* High-End Overlay */}
            <div className='absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100 bg-accent/20 backdrop-blur-sm'>
               <div className='text-center p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500'>
                 <p className='text-xs font-bold text-white uppercase tracking-widest'>View Architecture</p>
               </div>
            </div>

            <span className='absolute right-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-md border border-white/10'>
              {p.num}
            </span>
          </div>

          <div className='p-7 flex flex-col flex-1'>
            <p className='text-[10px] font-bold uppercase tracking-widest text-accent'>{p.category}</p>
            <h3 className='mt-2 font-display text-2xl font-bold text-white group-hover:text-accent transition-colors'>{p.name}</h3>
            <p className='mt-3 text-sm leading-relaxed text-white/60 line-clamp-2'>{p.problem}</p>

            <div className='mt-auto pt-6 flex gap-3'>
              <Magnetic>
                <Link href={`/projects/${p.slug}`} className='rounded-full bg-white px-5 py-2 text-xs font-bold text-black transition hover:bg-accent'>
                  Case Study
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id='projects' className='mesh-bg scroll-mt-28 py-24 relative overflow-hidden bg-[#0d0e0d]'>
      <div className='absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-accent/5 blur-[120px] pointer-events-none' />
      <div className='mx-auto max-w-7xl px-6 relative z-10'>
        <Reveal>
          <div className='mb-16 text-center lg:text-left'>
            <p className='text-sm font-semibold uppercase tracking-widest text-accent/70'>Featured Work</p>
            <h2 className='mt-3 font-display text-5xl font-bold tracking-tighter text-white md:text-6xl'>
              Digital <span className='text-gradient'>Impact.</span>
            </h2>
            <p className='mt-4 max-w-2xl text-lg leading-relaxed text-white/50'>
              A curated selection of high-impact products engineered for scalability and performance.
            </p>
          </div>
        </Reveal>
        <div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
