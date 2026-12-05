'use client';

import Reveal from '@/components/Reveal';
import { posts } from '@/lib/data';

export default function Blog() {
  return (
    <section id='blog' className='scroll-mt-28 py-24 bg-[#000b1a] relative overflow-hidden'>
      <div className='absolute top-0 right-0 w-full h-full bg-accent/5 blur-[120px] pointer-events-none' />
      <div className='mx-auto max-w-6xl px-6 relative z-10'>
        <Reveal>
          <p className='text-sm font-semibold uppercase tracking-widest text-accent/70'>Blog</p>
          <h2 className='mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl'>Writing & Thinking</h2>
          <div className='mt-5 flex flex-wrap gap-2'>
            {['Development', 'Design', 'AI', 'Startups', 'Technology'].map((c) => (
              <span key={c} className='glass rounded-full px-4 py-1.5 text-xs font-semibold text-white/80 border border-white/10'>
                {c}
              </span>
            ))}
          </div>
        </Reveal>

        <div className='mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.07} className='h-full'>
              <article className='group glass flex h-full flex-col rounded-glass p-6 shadow-lux-sm transition duration-500 hover:-translate-y-1.5 hover:shadow-glow border border-white/10 bg-[#002147]/60'>
                <p className='text-xs font-semibold uppercase tracking-widest text-accent'>{p.category}</p>
                <h3 className='mt-3 flex-1 font-display text-lg font-bold leading-snug tracking-tight transition group-hover:text-accent text-white'>
                  <a href='#'>{p.title}</a>
                </h3>
                <div className='mt-4 flex flex-wrap gap-2'>
                  {p.tags.map((t) => (
                    <span key={t} className='rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/60'>
                      {t}
                    </span>
                  ))}
                </div>
                <div className='mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/40'>
                  <span>
                    {p.read} · {p.views}
                  </span>
                  <button type='button' className='font-semibold text-white/60 transition hover:text-accent' aria-label={`Share ${p.title}`}>
                    Share ↗
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
