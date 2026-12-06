'use client';

import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { projects, type Project } from '@/lib/data';
import { projectDetails } from '@/lib/projectDetails';
import { useLang, type T } from '@/lib/i18n';

const copy = {
  eyebrow: { en: 'Featured Work', so: 'Shaqooyinka La Doortay' },
  title: { en: 'Digital', so: 'Saameyn' },
  titleAccent: { en: 'Impact.', so: 'Dijitaal.' },
  intro: {
    en: 'A curated selection of high-impact products. Each case study walks through the problem, the solution, the outcome and how the product actually works.',
    so: 'Xulasho alaab saameyn weyn leh. Mashruuc kasta wuxuu sharxayaa dhibaatada, xalka, natiijada iyo sida alaabtu dhab ahaan u shaqeyso.',
  },
  outcome: { en: 'Outcome', so: 'Natiijada' },
  open: { en: 'View Case Study', so: 'Eeg Faahfaahinta' },
  apps: { en: 'Mobile Apps', so: 'Apps Moobayl' },
  appsIntro: {
    en: 'Cross-platform apps built in Flutter. These are real screens from each app.',
    so: 'Apps cross-platform ah oo Flutter lagu dhisay. Kuwani waa shaashado dhab ah oo app kasta ka mid ah.',
  },
  web: { en: 'Web Platforms & Systems', so: 'Madallo Web & Nidaamyo' },
  builtWith: { en: 'Built with', so: 'Lagu dhisay' },
} satisfies Record<string, T>;

/** A phone frame around a real app screen. */
function Phone({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[26px] border-[5px] border-forest-950 bg-forest-950 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] ${className}`}>
      <img src={src} alt={alt} className='aspect-[9/19.5] w-full object-cover object-top' loading='lazy' />
    </div>
  );
}

function AppShowcase({ p, index }: { p: Project; index: number }) {
  const { t } = useLang();
  const d = projectDetails[p.slug];
  const [left, centre, right] = p.screens ?? [];
  const flip = index % 2 === 1;

  return (
    <Reveal delay={0.05}>
      <Link
        href={`/projects/${p.slug}`}
        className='group grid overflow-hidden rounded-glass-lg border border-cream/10 bg-forest-700/60 shadow-lux transition-[border-color,transform] duration-300 ease-out hover:-translate-y-1 hover:border-cream/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:grid-cols-2'
      >
        {/* Phones */}
        <div
          className={`relative flex items-end justify-center gap-3 overflow-hidden bg-gradient-to-br from-[#A66A43]/25 via-forest-800 to-forest-950 px-6 pb-0 pt-10 sm:gap-4 lg:min-h-[520px] ${
            flip ? 'lg:order-2' : ''
          }`}
        >
          <div aria-hidden='true' className='absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C98B5E]/25 blur-3xl' />
          {left && (
            <Phone
              src={left}
              alt=''
              className='relative mb-6 hidden w-[28%] max-w-[170px] -rotate-6 transition-transform duration-500 ease-out group-hover:-translate-x-2 group-hover:-rotate-[8deg] sm:block'
            />
          )}
          {centre && (
            <Phone
              src={centre}
              alt={`${p.name} — app screen`}
              className='relative z-10 w-[52%] max-w-[230px] transition-transform duration-500 ease-out group-hover:-translate-y-2 sm:w-[34%]'
            />
          )}
          {right && (
            <Phone
              src={right}
              alt=''
              className='relative mb-6 hidden w-[28%] max-w-[170px] rotate-6 transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:rotate-[8deg] sm:block'
            />
          )}
        </div>

        {/* Story */}
        <div className='flex flex-col p-7 sm:p-10'>
          <div className='flex items-center gap-3'>
            {p.logo && (
              <span className='flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-cream/20 bg-white'>
                <img src={p.logo} alt='' className='h-full w-full object-contain' loading='lazy' />
              </span>
            )}
            <div>
              <p className='text-[11px] font-bold uppercase tracking-widest text-accent'>
                {p.num} · {t(d.category)}
              </p>
              <p className='text-xs text-cream/60'>{t(d.role)}</p>
            </div>
          </div>
          <h4 className='mt-5 font-display text-3xl font-bold tracking-tight text-cream md:text-4xl'>{p.name}</h4>
          <p className='mt-4 leading-relaxed text-cream/75'>{t(d.solution)}</p>

          {d.highlights.length > 0 && (
            <dl className='mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4'>
              {d.highlights.map((h) => (
                <div key={h.label.en} className='flex flex-col-reverse rounded-2xl border border-cream/10 bg-cream/[0.04] px-3 py-3'>
                  <dt className='mt-0.5 text-[10px] uppercase leading-tight tracking-wide text-cream/55'>{t(h.label)}</dt>
                  <dd className='font-display text-xl font-bold text-cream'>{h.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className='mt-6 flex flex-wrap gap-2'>
            {p.platforms?.map((pl) => (
              <span key={pl} className='rounded-full bg-[#A66A43]/25 px-3 py-1 text-xs font-bold text-[#E2B48F]'>
                {pl}
              </span>
            ))}
          </div>
          <p className='mt-4 text-sm text-cream/60'>
            <span className='font-semibold text-cream/80'>{t(copy.builtWith)}:</span> {d.tech.slice(0, 6).join(' · ')}
          </p>

          <span className='mt-auto inline-flex items-center gap-2 pt-8 text-sm font-bold text-cream'>
            {t(copy.open)}
            <span aria-hidden='true' className='transition-transform duration-200 ease-out group-hover:translate-x-1'>
              →
            </span>
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const { t } = useLang();
  const d = projectDetails[p.slug];

  return (
    <Reveal delay={index * 0.08} className='h-full'>
      {/* The whole card is the link; no cursor-driven tilt. */}
      <Link
        href={`/projects/${p.slug}`}
        className='group flex h-full flex-col overflow-hidden rounded-glass border border-cream/10 bg-forest-700/80 shadow-lux-sm transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:border-cream/25 hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'
      >
        <div className={`relative h-60 overflow-hidden bg-gradient-to-br ${p.gradient}`}>
          <img src={p.image} alt='' className='h-full w-full object-cover object-[center_35%]' loading='lazy' />
          <div className='absolute inset-0 bg-gradient-to-t from-forest-800 via-forest-800/10 to-transparent' />

          <span className='absolute left-4 top-4 rounded-full border border-cream/15 bg-forest-950/60 px-3 py-1 text-[10px] font-bold text-cream backdrop-blur-md'>
            {p.num}
          </span>
          {p.logo && (
            <span className='absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-cream/20 bg-white shadow-lux-sm'>
              <img src={p.logo} alt='' className='h-full w-full object-contain' loading='lazy' />
            </span>
          )}
          <span className='absolute right-4 top-4 flex items-center gap-2 rounded-full border border-cream/15 bg-forest-950/60 px-3 py-1 backdrop-blur-md'>
            <span className='h-1.5 w-1.5 rounded-full bg-accent' />
            <span className='font-mono text-[9px] uppercase tracking-wider text-cream/75'>{t(d.status)}</span>
          </span>
        </div>

        <div className='flex flex-1 flex-col p-7'>
          <p className='text-[10px] font-bold uppercase tracking-widest text-accent'>{t(d.category)}</p>
          <p className='mt-1 text-xs text-cream/55'>{t(d.role)}</p>
          <h4 className='mt-2 font-display text-2xl font-bold text-cream'>{p.name}</h4>
          <p className='mt-3 line-clamp-3 text-sm leading-relaxed text-cream/65'>{t(d.problem)}</p>

          <div className='mt-5 rounded-2xl border border-cream/10 bg-cream/[0.04] p-4'>
            <p className='text-[10px] font-bold uppercase tracking-widest text-cream/50'>{t(copy.outcome)}</p>
            <p className='mt-1.5 line-clamp-2 text-sm font-medium text-cream/85'>{t(d.outcome)}</p>
          </div>

          <span className='mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-cream'>
            {t(copy.open)}
            <span aria-hidden='true' className='transition-transform duration-200 ease-out group-hover:translate-x-1'>
              →
            </span>
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

const apps = projects.filter((p) => p.kind === 'app');
const web = projects.filter((p) => p.kind === 'web');

export default function Projects() {
  const { t } = useLang();
  return (
    <section id='projects' className='mesh-bg relative scroll-mt-28 overflow-hidden bg-forest-950 py-24'>
      <div className='relative z-10 mx-auto max-w-7xl px-6'>
        <Reveal>
          <div className='mb-16 text-center lg:text-left'>
            <p className='text-sm font-semibold uppercase tracking-widest text-accent'>{t(copy.eyebrow)}</p>
            <h2 className='mt-3 font-display text-5xl font-bold tracking-tighter text-cream md:text-6xl'>
              {t(copy.title)} <span className='text-gradient'>{t(copy.titleAccent)}</span>
            </h2>
            <p className='mt-4 max-w-2xl text-lg leading-relaxed text-cream/60'>{t(copy.intro)}</p>
          </div>
        </Reveal>
        {/* Apps lead the section, each with a phone showcase of its real screens. */}
        <Reveal>
          <div className='mb-8 flex flex-wrap items-end justify-between gap-4'>
            <div>
              <h3 className='font-display text-2xl font-bold text-cream md:text-3xl'>{t(copy.apps)}</h3>
              <p className='mt-2 text-cream/65'>{t(copy.appsIntro)}</p>
            </div>
          </div>
        </Reveal>
        <div className='space-y-8'>
          {apps.map((p, i) => (
            <AppShowcase key={p.slug} p={p} index={i} />
          ))}
        </div>

        <Reveal>
          <h3 className='mb-8 mt-20 font-display text-2xl font-bold text-cream md:text-3xl'>{t(copy.web)}</h3>
        </Reveal>
        <div className='grid grid-cols-1 gap-8 md:grid-cols-2'>
          {web.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
