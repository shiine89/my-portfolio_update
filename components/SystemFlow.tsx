'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import type { Lane, WorkflowStep } from '@/lib/projectDetails';
import { useLang, type T } from '@/lib/i18n';

const ORDER: Lane[] = ['user', 'app', 'api', 'db', 'admin', 'external'];
const STEP_MS = 5200;

const copy = {
  step: { en: 'Step', so: 'Tallaabada' },
  request: { en: 'Request', so: 'Codsi' },
  response: { en: 'Response', so: 'Jawaab' },
  play: { en: 'Play', so: 'Daar' },
  pause: { en: 'Pause', so: 'Jooji' },
  prev: { en: 'Previous step', so: 'Tallaabadii hore' },
  next: { en: 'Next step', so: 'Tallaabada xigta' },
  steps: { en: 'Workflow steps', so: 'Tallaabooyinka socodka' },
} satisfies Record<string, T>;

function LaneIcon({ lane }: { lane: Lane }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  switch (lane) {
    case 'user':
      return (
        <svg {...common}>
          <circle cx='12' cy='8' r='4' />
          <path d='M4 21c0-4 3.6-7 8-7s8 3 8 7' />
        </svg>
      );
    case 'app':
      return (
        <svg {...common}>
          <rect x='6' y='2' width='12' height='20' rx='2.5' />
          <path d='M11 18h2' />
        </svg>
      );
    case 'api':
      return (
        <svg {...common}>
          <rect x='3' y='4' width='18' height='7' rx='1.5' />
          <rect x='3' y='13' width='18' height='7' rx='1.5' />
          <path d='M7 7.5h.01M7 16.5h.01' />
        </svg>
      );
    case 'db':
      return (
        <svg {...common}>
          <ellipse cx='12' cy='5' rx='8' ry='3' />
          <path d='M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5' />
          <path d='M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3' />
        </svg>
      );
    case 'admin':
      return (
        <svg {...common}>
          <path d='M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z' />
          <path d='m9 12 2 2 4-4' />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x='2' y='5' width='20' height='14' rx='2' />
          <path d='M2 10h20M6 15h4' />
        </svg>
      );
  }
}

export default function SystemFlow({ steps, lanes }: { steps: WorkflowStep[]; lanes: Partial<Record<Lane, string>> }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { margin: '-20% 0px -20% 0px' });
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(!reduce);

  const nodes = ORDER.filter((l) => lanes[l]);
  const step = steps[active];
  const fromIdx = Math.max(nodes.indexOf(step.from), 0);
  const toIdx = Math.max(nodes.indexOf(step.to), 0);
  const centre = (i: number) => ((i + 0.5) / nodes.length) * 100;

  const go = useCallback((i: number) => setActive((i + steps.length) % steps.length), [steps.length]);

  // Auto-advance while visible; any manual choice pauses it.
  useEffect(() => {
    if (!playing || !inView || reduce) return;
    const id = window.setTimeout(() => go(active + 1), STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, playing, inView, reduce, go]);

  const choose = (i: number) => {
    setPlaying(false);
    go(i);
  };

  return (
    <div ref={root} className='mt-10 grid gap-6 lg:grid-cols-[minmax(0,330px)_1fr]'>
      {/* Step list */}
      <ol aria-label={t(copy.steps)} className='space-y-2'>
        {steps.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.title.en}>
              <button
                type='button'
                onClick={() => choose(i)}
                aria-current={on ? 'step' : undefined}
                className={`group flex w-full gap-3 rounded-glass-sm border p-4 text-left transition-colors duration-200 ${
                  on ? 'border-copper/60 bg-forest-700/80' : 'border-cream/10 bg-forest-700/30 hover:border-cream/25 hover:bg-forest-700/50'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    on ? 'bg-bordo text-cream' : 'bg-cream/10 text-cream/70'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className='min-w-0'>
                  <span className={`block font-semibold ${on ? 'text-cream' : 'text-cream/80'}`}>{t(s.title)}</span>
                  {on && <span className='mt-1 block text-sm leading-relaxed text-cream/70'>{t(s.desc)}</span>}
                  {on && playing && !reduce && (
                    <span className='mt-3 block h-0.5 overflow-hidden rounded-full bg-cream/10'>
                      <motion.span
                        key={active}
                        className='block h-full origin-left bg-copper'
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: inView ? 1 : 0 }}
                        transition={{ duration: STEP_MS / 1000, ease: 'linear' }}
                      />
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Live system view */}
      <div className='overflow-hidden rounded-glass border border-cream/10 bg-pine-deep/80 shadow-lux'>
        <div className='flex items-center justify-between border-b border-cream/10 px-5 py-3'>
          <p className='text-xs font-bold uppercase tracking-widest text-cream/60'>
            {t(copy.step)} {active + 1} / {steps.length}
          </p>
          <div className='flex items-center gap-1'>
            <button
              type='button'
              onClick={() => choose(active - 1)}
              aria-label={t(copy.prev)}
              className='flex h-10 w-10 items-center justify-center rounded-full text-cream/80 transition-colors hover:bg-cream/10 hover:text-cream'
            >
              ←
            </button>
            <button
              type='button'
              onClick={() => setPlaying((p) => !p)}
              aria-pressed={playing}
              className='min-h-[40px] rounded-full border border-cream/20 px-4 text-xs font-bold text-cream transition-colors hover:bg-cream/10'
            >
              {playing ? t(copy.pause) : t(copy.play)}
            </button>
            <button
              type='button'
              onClick={() => choose(active + 1)}
              aria-label={t(copy.next)}
              className='flex h-10 w-10 items-center justify-center rounded-full text-cream/80 transition-colors hover:bg-cream/10 hover:text-cream'
            >
              →
            </button>
          </div>
        </div>

        <div className={`grid gap-6 p-5 ${step.screen ? 'md:grid-cols-[1fr_170px]' : ''}`}>
          <div className='min-w-0'>
            {/* Architecture: the parts of the system, with the live path for this step */}
            <div className='relative'>
              <div className='grid gap-2' style={{ gridTemplateColumns: `repeat(${nodes.length}, minmax(0, 1fr))` }}>
                {nodes.map((lane, i) => {
                  const lit = i === fromIdx || i === toIdx;
                  return (
                    <div
                      key={lane}
                      className={`flex flex-col items-center gap-2 rounded-2xl border px-1 py-3 text-center transition-colors duration-300 ${
                        lit ? 'border-copper/70 bg-copper/15 text-cream' : 'border-cream/10 bg-cream/[0.03] text-cream/55'
                      }`}
                    >
                      <LaneIcon lane={lane} />
                      <span className='text-[10px] font-semibold leading-tight sm:text-[11px]'>{lanes[lane]}</span>
                    </div>
                  );
                })}
              </div>

              {/* Path and the packet travelling along it */}
              <div className='relative mt-3 h-6' aria-hidden='true'>
                <div className='absolute inset-x-0 top-1/2 h-px bg-cream/10' />
                {/* Transforms only: x is a % of the full-width track, so it lines up with the node centres. */}
                <motion.div
                  className='absolute inset-x-0 top-1/2 h-0.5 origin-left -translate-y-1/2 bg-copper/70'
                  animate={{
                    x: `${Math.min(centre(fromIdx), centre(toIdx))}%`,
                    scaleX: Math.max(Math.abs(centre(toIdx) - centre(fromIdx)), 0.5) / 100,
                  }}
                  transition={{ duration: reduce ? 0 : 0.4, ease: 'easeOut' }}
                />
                {!reduce && fromIdx !== toIdx && (
                  <motion.div
                    key={active}
                    className='absolute inset-0'
                    initial={{ x: `${centre(fromIdx)}%` }}
                    animate={{ x: [`${centre(fromIdx)}%`, `${centre(toIdx)}%`] }}
                    transition={{ duration: 1.4, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.5 }}
                  >
                    <span className='absolute left-0 top-1/2 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-cream shadow-[0_0_12px_rgba(245,221,197,0.9)]' />
                  </motion.div>
                )}
              </div>
            </div>

            {/* What actually happens in code */}
            <AnimatePresence mode='wait'>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.15, ease: 'easeIn' } }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className='mt-4 space-y-2 font-mono text-[12.5px] leading-relaxed'
              >
                <div className='rounded-xl border border-cream/10 bg-black/30 p-3'>
                  <p className='mb-1 font-sans text-[10px] font-bold uppercase tracking-widest text-copper-light'>
                    → {t(copy.request)} · {lanes[step.from]} → {lanes[step.to]}
                  </p>
                  <p className='break-words text-cream/90'>{step.request}</p>
                </div>
                <motion.div
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: reduce ? 0 : 0.9, duration: 0.3 }}
                  className='rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-3'
                >
                  <p className='mb-1 font-sans text-[10px] font-bold uppercase tracking-widest text-emerald-300'>← {t(copy.response)}</p>
                  <p className='break-words text-cream/90'>{step.response}</p>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {step.screen && (
            <AnimatePresence mode='wait'>
              <motion.figure
                key={step.screen}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className='mx-auto w-[170px]'
              >
                <div className='overflow-hidden rounded-[22px] border-4 border-forest-950 bg-forest-950 shadow-lux'>
                  <img src={step.screen} alt={t(step.title)} className='max-h-[340px] w-full object-cover object-top' />
                </div>
              </motion.figure>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
