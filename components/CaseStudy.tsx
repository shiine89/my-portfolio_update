'use client';

import Link from 'next/link';
import Reveal from '@/components/Reveal';
import type { Project } from '@/lib/data';

export default function CaseStudy({ project }: { project: Project }) {
  const sections: Array<[string, string]> = [
    ['Challenge', project.caseStudy.challenge],
    ['Research', project.caseStudy.research],
    ['Process', project.caseStudy.process],
    ['Wireframes', project.caseStudy.wireframes],
    ['UI Design', project.caseStudy.uiDesign],
    ['Development', project.caseStudy.development],
  ];

  return (
    <main className='mesh-bg min-h-screen pb-24 pt-36'>
      <div className='mx-auto max-w-4xl px-6'>
        <Reveal>
          <Link href='/#projects' className='text-sm font-semibold text-ink-400 transition hover:text-ink-900'>
            ← Back to projects
          </Link>
          <p className='mt-8 text-sm font-semibold uppercase tracking-widest text-ink-400'>
            {project.num} — {project.category}
          </p>
          <h1 className='mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl'>{project.name}</h1>
          <p className='mt-5 max-w-2xl text-lg leading-relaxed text-ink-600'>{project.solution}</p>
          <div className='mt-6 flex flex-wrap gap-2'>
            {project.tech.map((t) => (
              <span key={t} className='glass rounded-full px-4 py-1.5 text-xs font-semibold'>
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className={`mt-12 rounded-glass-lg bg-gradient-to-br ${project.gradient} p-8 shadow-lux`}>
            <div className='glass-strong rounded-glass p-6'>
              <div className='flex gap-1.5'>
                <span className='h-2.5 w-2.5 rounded-full bg-rose-300' />
                <span className='h-2.5 w-2.5 rounded-full bg-amber-300' />
                <span className='h-2.5 w-2.5 rounded-full bg-accent' />
              </div>
              <div className='mt-4 grid gap-3 sm:grid-cols-3'>
                {project.features.slice(0, 6).map((f) => (
                  <div key={f} className='neu rounded-2xl bg-white px-4 py-3 text-center text-xs font-semibold text-ink-600'>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className='mt-16 space-y-12'>
          {sections.map(([title, body], i) => (
            <Reveal key={title} delay={i * 0.04}>
              <section className='grid gap-4 md:grid-cols-[180px_1fr]'>
                <h2 className='font-display text-lg font-bold tracking-tight'>
                  <span className='mr-2 text-sm text-ink-400'>{String(i + 1).padStart(2, '0')}</span>
                  {title}
                </h2>
                <p className='leading-relaxed text-ink-600'>{body}</p>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <section className='mt-16'>
            <h2 className='font-display text-lg font-bold tracking-tight'>
              <span className='mr-2 text-sm text-ink-400'>07</span>Results
            </h2>
            <div className='mt-6 grid gap-4 sm:grid-cols-2'>
              {project.caseStudy.results.map((r) => (
                <div key={r} className='glass flex items-start gap-3 rounded-glass-sm p-5 shadow-lux-sm'>
                  <span className='mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent shadow-glow' />
                  <p className='text-sm font-semibold leading-relaxed'>{r}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.1}>
          <section className='glass mt-12 rounded-glass-lg p-8 shadow-lux-sm'>
            <h2 className='font-display text-lg font-bold tracking-tight'>
              <span className='mr-2 text-sm text-ink-400'>08</span>Lessons Learned
            </h2>
            <p className='mt-4 leading-relaxed text-ink-600'>{project.caseStudy.lessons}</p>
          </section>
        </Reveal>

        <Reveal delay={0.15}>
          <div className='mt-14 flex flex-wrap justify-center gap-3'>
            <a href='#' className='rounded-full bg-ink-900 px-7 py-3.5 text-sm font-semibold text-white transition duration-300 hover:shadow-glow'>
              View Live Demo
            </a>
            <Link href='/#contact' className='glass rounded-full px-7 py-3.5 text-sm font-semibold transition hover:bg-white'>
              Start a Similar Project
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
