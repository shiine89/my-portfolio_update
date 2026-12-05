'use client';

import React from 'react';
import Reveal from '@/components/Reveal';
import { motion } from 'framer-motion';

const skills = [
  { name: 'TypeScript', level: 'Expert', color: '#3178C6' },
  { name: 'React', level: 'Expert', color: '#61DAFB' },
  { name: 'Next.js', level: 'Expert', color: '#ffffff' },
  { name: 'Node.js', level: 'Advanced', color: '#339933' },
  { name: 'Three.js', level: 'Advanced', color: '#ffffff' },
  { name: 'Tailwind', level: 'Expert', color: '#06B6D4' },
  { name: 'Python', level: 'Advanced', color: '#3776AB' },
  { name: 'Rust', level: 'Intermediate', color: '#DEA584' },
];

export default function TechStack() {
  return (
    <section id='tech-stack' className='scroll-mt-28 py-24 bg-[#0d0e0d] relative overflow-hidden'>
      <div className='absolute bottom-0 left-0 w-full h-full bg-accent/5 blur-[120px] pointer-events-none' />
      <div className='mx-auto max-w-6xl px-6 relative z-10'>
        <Reveal>
          <div className='mb-16 text-center lg:text-left'>
            <p className='text-sm font-semibold uppercase tracking-widest text-accent/70'>Tech Stack</p>
            <h2 className='mt-3 font-display text-4xl font-bold tracking-tighter text-white md:text-5xl'>
              The Skill <span className='text-gradient'>Ecosystem.</span>
            </h2>
          </div>
        </Reveal>

        <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4'>
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={i * 0.05}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className='glass p-6 rounded-glass-lg border border-white/10 bg-[#242624]/60 backdrop-blur-xl text-center group'
              >
                <div
                  className='w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center text-xs font-bold text-white transition-all duration-500 group-hover:shadow-glow'
                  style={{ backgroundColor: `${skill.color}44`, borderColor: skill.color, border: '1px solid' }}
                >
                  {skill.name.substring(0, 2).toUpperCase()}
                </div>
                <h3 className='text-sm font-bold text-white group-hover:text-accent transition-colors'>{skill.name}</h3>
                <p className='text-[10px] uppercase tracking-widest text-white/40 mt-1'>{skill.level}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
