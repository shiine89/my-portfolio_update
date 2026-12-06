'use client';

import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SystemFlow from '@/components/SystemFlow';
import type { Project } from '@/lib/data';
import type { ProjectDetails } from '@/lib/projectDetails';
import { useLang, type T } from '@/lib/i18n';

// All projects point to one GitHub profile rather than individual repositories.
const GITHUB_PROFILE = 'https://github.com/shiine89';

const copy = {
  back: { en: '← Back to projects', so: '← Ku noqo mashaariicda' },
  role: { en: 'My role', so: 'Doorkayga' },
  problem: { en: 'Problem', so: 'Dhibaatada' },
  solution: { en: 'Solution', so: 'Xalka' },
  outcome: { en: 'Outcome', so: 'Natiijada' },
  howTitle: { en: 'How it works', so: 'Sida uu u shaqeeyo' },
  howIntro: {
    en: 'Pick a step, or let it play: the live path shows which parts of the system talk, and below is what actually runs in the code.',
    so: 'Dooro tallaabo, ama u daa inuu is-wado: jidka iftiimaya wuxuu muujinayaa qaybaha nidaamka ee wada hadlaya, hoosna waa waxa dhab ahaan koodka ku dhaca.',
  },
  features: { en: 'What it does', so: 'Waxa uu qabto' },
  screens: { en: 'Screens', so: 'Shaashadaha' },
  stack: { en: 'Built with', so: 'Waxaa lagu dhisay' },
  repo: { en: 'GitHub · shiine89', so: 'GitHub · shiine89' },
  similar: { en: 'Start a Similar Project', so: 'Bilow Mashruuc La Mid Ah' },
} satisfies Record<string, T>;

export default function CaseStudy({ project, details: d }: { project: Project; details: ProjectDetails }) {
  const { t } = useLang();

  const summary: Array<{ label: T; body: T }> = [
    { label: copy.problem, body: d.problem },
    { label: copy.solution, body: d.solution },
    { label: copy.outcome, body: d.outcome },
  ];

  return (
    <main className='mesh-bg min-h-screen bg-forest-850 pb-24 pt-36 text-cream'>
      <div className='mx-auto max-w-6xl px-6'>
        <Reveal>
          <Link
            href='/#projects'
            className='inline-flex min-h-[44px] items-center rounded-full px-1 text-sm font-semibold text-cream/65 transition-colors hover:text-cream'
          >
            {t(copy.back)}
          </Link>
          <div className='mt-6 flex flex-wrap items-center gap-4'>
            {project.logo && (
              <span className='flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-cream/20 bg-white'>
                <img src={project.logo} alt={`${project.name} logo`} className='h-full w-full object-contain' />
              </span>
            )}
            <div>
              <p className='text-sm font-semibold uppercase tracking-widest text-cream/70'>
                {project.num} — {t(d.category)}
              </p>
              <span className='mt-2 inline-block rounded-full border border-cream/20 bg-bordo/60 px-3 py-1 text-xs font-semibold text-cream'>
                {t(d.status)}
              </span>
            </div>
          </div>
          <h1 className='mt-5 font-display text-4xl font-bold tracking-tight md:text-6xl'>{project.name}</h1>
          <p className='mt-4 text-cream/75'>
            <span className='font-semibold text-cream'>{t(copy.role)}:</span> {t(d.role)}
          </p>
          <div className='mt-5 flex flex-wrap gap-3'>
            {d.link && (
              <a
                href={d.link.href}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex min-h-[44px] items-center gap-2 rounded-full bg-bordo px-5 text-sm font-semibold text-cream transition-colors hover:bg-bordo-light'
              >
                {d.link.label} <span aria-hidden='true'>↗</span>
              </a>
            )}
            {(
              <a
                href={GITHUB_PROFILE}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cream/25 px-5 text-sm font-semibold text-cream transition-colors hover:bg-cream/10'
              >
                <svg width='16' height='16' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
                  <path d='M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z' />
                </svg>
                {t(copy.repo)}
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className='mt-10 overflow-hidden rounded-glass-lg border border-cream/10 bg-forest-900 shadow-lux'>
            <img src={project.image} alt={project.name} className='h-[280px] w-full object-cover object-center md:h-[440px]' />
          </div>
        </Reveal>

        {d.highlights.length > 0 && (
          <Reveal delay={0.1}>
            <dl className='mt-8 grid grid-cols-2 gap-4 md:grid-cols-4'>
              {d.highlights.map((h) => (
                <div key={h.label.en} className='rounded-glass-sm border border-cream/10 bg-forest-700/50 p-5'>
                  <dt className='text-xs font-semibold uppercase tracking-wider text-cream/55'>{t(h.label)}</dt>
                  <dd className='mt-1 font-display text-3xl font-bold text-cream'>{h.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {/* Problem → Solution → Outcome */}
        <div className='mt-14 grid gap-5 md:grid-cols-3'>
          {summary.map((s, i) => (
            <Reveal key={s.label.en} delay={i * 0.08} className='h-full'>
              <section className='flex h-full flex-col rounded-glass border border-cream/10 bg-forest-700/60 p-7 shadow-lux-sm'>
                <div className='flex items-center gap-3'>
                  <span className='flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs font-bold text-bordo'>
                    {i + 1}
                  </span>
                  <h2 className='font-display text-xl font-bold'>{t(s.label)}</h2>
                </div>
                <p className='mt-4 leading-relaxed text-cream/80'>{t(s.body)}</p>
              </section>
            </Reveal>
          ))}
        </div>

        <section className='mt-20' aria-labelledby='how-title'>
          <Reveal>
            <h2 id='how-title' className='font-display text-3xl font-bold tracking-tight md:text-4xl'>
              {t(copy.howTitle)}
            </h2>
            <p className='mt-3 max-w-2xl text-cream/65'>{t(copy.howIntro)}</p>
          </Reveal>
          <SystemFlow steps={d.workflow} lanes={d.lanes} />
        </section>

        <section className='mt-20'>
          <Reveal>
            <h2 className='font-display text-3xl font-bold tracking-tight md:text-4xl'>{t(copy.features)}</h2>
          </Reveal>
          <ul className='mt-8 grid gap-3 sm:grid-cols-2'>
            {d.features.map((f, i) => (
              <Reveal key={f.en} delay={0.03 * i}>
                <li className='flex items-center gap-3 rounded-glass-sm border border-cream/10 bg-forest-700/50 px-5 py-4'>
                  <span className='h-2 w-2 shrink-0 rounded-full bg-copper' />
                  <span className='font-medium text-cream/90'>{t(f)}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>

        {d.gallery.length > 0 && (
          <section className='mt-20'>
            <Reveal>
              <h2 className='font-display text-3xl font-bold tracking-tight md:text-4xl'>{t(copy.screens)}</h2>
            </Reveal>
            <div className='mt-8 flex flex-wrap items-start justify-center gap-6'>
              {d.gallery.map((g, i) => (
                <Reveal key={g.src} delay={0.06 * i} className={g.tall ? 'w-[200px] sm:w-[220px]' : 'w-full'}>
                  <figure>
                    <div
                      className={`overflow-hidden border border-cream/15 bg-forest-900 shadow-lux ${
                        g.tall ? 'max-h-[470px] rounded-[26px]' : 'rounded-glass'
                      }`}
                    >
                      <img src={g.src} alt={t(g.caption)} className='w-full object-cover object-top' loading='lazy' />
                    </div>
                    <figcaption className='mt-3 text-center text-sm text-cream/65'>{t(g.caption)}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <Reveal delay={0.1}>
          <section className='mt-20 rounded-glass-lg border border-cream/10 bg-forest-700/50 p-8'>
            <h2 className='font-display text-2xl font-bold tracking-tight'>{t(copy.stack)}</h2>
            <div className='mt-5 flex flex-wrap gap-2'>
              {d.tech.map((tech) => (
                <span key={tech} className='rounded-full border border-cream/15 bg-cream/5 px-4 py-1.5 text-sm font-semibold text-cream/90'>
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.15}>
          <div className='mt-14 flex justify-center'>
            <Link
              href='/#contact'
              className='inline-flex min-h-[48px] items-center rounded-full bg-bordo px-7 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-bordo-light'
            >
              {t(copy.similar)}
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
