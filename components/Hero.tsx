'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import Magnetic from '@/components/Magnetic';
import Hero3DScene from '@/components/Hero3DScene';
import Link from 'next/link';

const languages = [
  { name: 'TypeScript', color: '#3178C6', icon: 'TS' },
  { name: 'React', color: '#61DAFB', icon: 'RE' },
  { name: 'Next.js', color: '#ffffff', icon: 'NX' },
  { name: 'Node.js', color: '#339933', icon: 'ND' },
  { name: 'Three.js', color: '#ffffff', icon: '3J' },
  { name: 'Tailwind', color: '#06B6D4', icon: 'TW' },
  { name: 'Python', color: '#3776AB', icon: 'PY' },
  { name: 'Rust', color: '#DEA584', icon: 'RS' },
];

const badges = [
  { label: 'System Architecture', cls: '-left-4 top-10', delay: '0s' },
  { label: 'Distributed Systems', cls: '-right-2 top-2', delay: '0.6s' },
  { label: 'Kernel Development', cls: '-left-8 top-1/2', delay: '1.2s' },
  { label: 'High-Performance Computing', cls: '-right-6 top-1/3', delay: '1.8s' },
  { label: 'AI Infrastructure', cls: 'left-10 -bottom-4', delay: '0.9s' },
  { label: 'Low-Level Engineering', cls: '-right-4 bottom-14', delay: '1.5s' },
  { label: 'Enterprise Cloud', cls: 'left-1/3 -top-4', delay: '0.3s' },
  { label: 'Cybersecurity', cls: 'right-1/4 -bottom-6', delay: '2.1s' },
];

const stats = [
  { value: '∞', label: 'Passion for Code' },
  { value: '100+', label: 'Enterprise Systems' },
  { value: 'Scalable', label: 'Infrastructure' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: 'blur(12px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
};

function CodeRain() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10 z-0">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -100 }}
          animate={{ y: '100vh' }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10
          }}
          className="absolute text-[10px] font-mono text-accent/30"
          style={{ left: `${Math.random() * 100}%` }}
        >
          {`{ ${Math.random() > 0.5 ? 'void' : 'null'}; ${Math.random() > 0.5 ? '0x' : 'ptr'} ${Math.floor(Math.random() * 1000).toString(16)}`}
        </motion.div>
      ))}
    </div>
  );
}

function SplitWords({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-x-3 ${className}`}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="relative overflow-hidden inline-block">
          <motion.span
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
            className="inline-block"
          >
            {w}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const imgY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });

  return (
    <section ref={ref} id='home' className='relative scroll-mt-28 overflow-hidden pb-32 pt-48 bg-[#1a1c1a] text-[#f5f5dc]'>
      <CodeRain />
      <Hero3DScene />

      <div className='absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]' />

      <div className='relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 z-10'>
        <motion.div
          variants={container}
          initial='hidden'
          animate='show'
          style={{ y: textY, opacity: fade }}
          className="z-20"
        >
          <motion.p variants={fadeUp} className='inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 border border-white/10 backdrop-blur-md'>
            <span className='h-2 w-2 animate-pulse rounded-full bg-accent' />
            Software Architect
          </motion.p>

          <motion.h1 variants={fadeUp} className='mt-8 font-display text-6xl font-bold leading-[1.05] tracking-tighter md:text-7xl xl:text-9xl'>
            <span className='text-white opacity-90'>EnG Shiine</span>
            <br />
            <SplitWords
              text='Engineering Digital Legacies.'
              className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40"
            />
          </motion.h1>

          <motion.p variants={fadeUp} className='mt-8 max-w-xl text-lg leading-relaxed text-white/50 font-light'>
            I architect high-performance systems that bridge the gap between complex kernel logic and immersive creative interfaces.
          </motion.p>

          <motion.div variants={fadeUp} className='mt-12 flex flex-wrap gap-6'>
            <Magnetic>
              <Link
                href='/#projects'
                className='inline-block rounded-full bg-white px-8 py-4 text-sm font-bold text-black transition-all duration-300 hover:bg-accent hover:shadow-glow'
              >
                View Case Studies
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href='/#contact'
                className='glass-strong inline-block rounded-full px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-white/10'
              >
                Consultation
              </Link>
            </Magnetic>
          </motion.div>

          <motion.div variants={fadeUp} className='mt-20 flex flex-wrap gap-12 border-t border-white/10 pt-10'>
            {stats.map((s) => (
              <div key={s.label} className="group cursor-default">
                <p className='font-display text-4xl font-bold tracking-tighter group-hover:text-accent transition-colors'>{s.value}</p>
                <p className='mt-1 text-[10px] font-bold uppercase tracking-widest text-white/40'>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className='relative flex items-center justify-center'>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: imgY, rotateX, rotateY, transformPerspective: 1500 }}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onMouseLeave={() => {
              mx.set(0);
              my.set(0);
            }}
            className='relative mx-auto w-full lg:max-w-lg xl:max-w-xl z-20'
          >
            <div className='glass animate-float rounded-glass-lg p-3 shadow-lux border border-white/20 backdrop-blur-3xl'>
              <div className='relative aspect-[3/4] h-[500px] w-full overflow-hidden rounded-glass lg:h-[600px] xl:h-[700px] shadow-inner'>
                <img
                  src='/me.jpeg'
                  alt='EnG Shiine'
                  className='h-full w-full object-cover transition duration-1000 group-hover:scale-110'
                  loading='lazy'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent' />
              </div>
            </div>

            {/* CIRCLE LANGUAGE FLOW */}
            <div className='absolute inset-0 pointer-events-none'>
              {languages.map((lang, i) => {
                const angle = (i / languages.length) * Math.PI * 2;
                const radius = 320;
                return (
                  <motion.div
                    key={lang.name}
                    className='absolute top-1/2 left-1/2 w-12 h-12 rounded-full glass-strong flex items-center justify-center text-[10px] font-bold border border-white/20 text-white'
                    style={{
                      backgroundColor: `${lang.color}33`,
                      borderColor: lang.color,
                      boxShadow: `0 0 15px ${lang.color}44`
                    }}
                    animate={{
                      x: [
                        Math.cos(angle) * radius,
                        Math.cos(angle + Math.PI * 2) * radius
                      ],
                      y: [
                        Math.sin(angle) * radius,
                        Math.sin(angle + Math.PI * 2) * radius
                      ],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    {lang.icon}
                  </motion.div>
                );
              })}
            </div>

            {badges.map((b, i) => (
              <motion.span
                key={b.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.1 }}
                className={`glass-strong absolute ${b.cls} animate-float rounded-full px-4 py-2 text-xs font-bold shadow-lux-sm border border-white/20 backdrop-blur-md text-white`}
                style={{ animationDelay: b.delay }}
              >
                {b.label}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
