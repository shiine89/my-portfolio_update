import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { projects } from '@/lib/data';

export default function Projects() {
  return (
    <section id='projects' className='mesh-bg scroll-mt-28 py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <Reveal>
          <p className='text-sm font-semibold uppercase tracking-widest text-ink-400'>Featured Work</p>
          <h2 className='mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl'>
            Case Studies, Not Just Projects
          </h2>
          <p className='mt-4 max-w-2xl text-ink-600'>
            Every product below solved a real business problem. Open a case study to see the full journey from challenge
            to measurable results.
          </p>
        </Reveal>

        <div className='mt-12 grid gap-8 md:grid-cols-2'>
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08} className='h-full'>
              <article className='group glass flex h-full flex-col overflow-hidden rounded-glass shadow-lux-sm transition duration-500 hover:-translate-y-1.5 hover:shadow-lux'>
                <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${p.gradient}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.name}
                    className='absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105'
                    loading='lazy'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-ink-900/20 via-transparent to-transparent' />
                  {p.num === '05' && (
                    <span
                      aria-label='Mareeg Softwares'
                      className='absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/90 font-display text-[11px] font-bold tracking-widest text-ink-900 shadow-glow backdrop-blur'
                    >
                      MS
                    </span>
                  )}
                  <span className='absolute right-5 top-5 rounded-full bg-white/80 px-2.5 py-1 font-display text-[10px] font-bold tracking-widest text-ink-900 backdrop-blur'>
                    {p.num}
                  </span>
                </div>

                <div className='flex flex-1 flex-col p-7'>
                  <p className='text-xs font-semibold uppercase tracking-widest text-ink-400'>{p.category}</p>
                  <h3 className='mt-2 font-display text-xl font-bold tracking-tight'>{p.name}</h3>
                  <p className='mt-3 text-sm leading-relaxed text-ink-600'>
                    <span className='font-semibold text-ink-900'>Problem: </span>
                    {p.problem}
                  </p>
                  <p className='mt-2 text-sm leading-relaxed text-ink-600'>
                    <span className='font-semibold text-ink-900'>Solution: </span>
                    {p.solution}
                  </p>
                  <div className='mt-4 flex flex-wrap gap-2'>
                    {p.tech.map((t) => (
                      <span key={t} className='rounded-full bg-mist-100 px-3 py-1 text-xs font-semibold text-ink-600'>
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className='mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900'>
                    <span className='h-1.5 w-1.5 rounded-full bg-accent' />
                    {p.impact}
                  </p>
                  <div className='mt-auto flex gap-3 pt-6'>
                    <Link
                      href={`/projects/${p.slug}`}
                      className='rounded-full bg-ink-900 px-5 py-2.5 text-xs font-semibold text-white transition duration-300 hover:shadow-glow'
                    >
                      Case Study
                    </Link>
                    <a
                      href='#'
                      className='rounded-full border border-ink-900/10 bg-white/50 px-5 py-2.5 text-xs font-semibold transition hover:bg-white'
                    >
                      Live Demo
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
