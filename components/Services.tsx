'use client';

import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { projects } from '@/lib/data';
import { useLang, type T } from '@/lib/i18n';

type IconId = 'webDesign' | 'erp' | 'apps' | 'webDev' | 'brand';

type Service = {
  id: IconId;
  title: T;
  desc: T;
  includes: T[];
  /** Case studies that show this service in practice. */
  projects: string[];
  span: string;
};

const services: Service[] = [
  {
    id: 'webDev',
    title: { en: 'Web Development', so: 'Horumarinta Web' },
    desc: {
      en: 'Full-stack web platforms, dashboards and APIs built with React, Next.js, Node.js and Supabase, secure, fast and ready to grow.',
      so: 'Madallo web full-stack ah, dashboard-yo iyo API-yo lagu dhisay React, Next.js, Node.js iyo Supabase, kuwaas oo ammaan ah, degdeg ah oo diyaar u ah inay koraan.',
    },
    includes: [
      { en: 'SaaS platforms & admin dashboards', so: 'Madallo SaaS & dashboard maamul' },
      { en: 'REST APIs, authentication & databases', so: 'REST API, xaqiijin & database' },
      { en: 'Deployment & ongoing support', so: 'Daabacaad & taageero joogto ah' },
    ],
    projects: ['ptms', 'somali-quizlet', 'mareeg-softwares'],
    span: 'lg:col-span-4',
  },
  {
    id: 'apps',
    title: { en: 'Apps Development', so: 'Horumarinta Apps' },
    desc: {
      en: 'Cross-platform iOS and Android apps in Flutter, from the first prototype to the app stores.',
      so: 'Apps iOS iyo Android ah oo cross-platform ah oo Flutter lagu dhisay, laga bilaabo tijaabada koowaad ilaa store-yada.',
    },
    includes: [
      { en: 'Flutter apps for iOS & Android', so: 'Apps Flutter iOS & Android' },
      { en: 'Payments, chat & notifications', so: 'Lacag-bixin, wada-sheekaysi & ogeysiisyo' },
      { en: 'Store release & updates', so: 'Daabacaadda store-ka & cusboonaysiin' },
    ],
    projects: ['hoyihel', 'fh-glow'],
    span: 'lg:col-span-2',
  },
  {
    id: 'erp',
    title: { en: 'ERP Systems', so: 'Nidaamyada ERP' },
    desc: {
      en: 'Business systems that bring sales, inventory, staff, finance and reports into one place, replacing paper and spreadsheets.',
      so: 'Nidaamyo ganacsi oo hal meel isugu keena iibka, kaydka, shaqaalaha, maaliyadda iyo warbixinnada, kuna beddela warqadaha iyo spreadsheets-ka.',
    },
    includes: [
      { en: 'Sales, inventory & POS', so: 'Iib, kayd & POS' },
      { en: 'HR, finance & role-based access', so: 'Shaqaale, maaliyad & oggolaansho door' },
      { en: 'Reports & analytics', so: 'Warbixinno & falanqayn' },
    ],
    projects: ['dalabplus'],
    span: 'lg:col-span-2',
  },
  {
    id: 'webDesign',
    title: { en: 'Web Design', so: 'Naqshadaynta Web' },
    desc: {
      en: 'Clean, responsive websites and landing pages that present your business clearly and turn visitors into customers.',
      so: 'Website-yo iyo bogag hore oo nadiif ah oo responsive ah, kuwaas oo si cad u soo bandhiga ganacsigaaga oo booqdayaasha u beddela macaamiil.',
    },
    includes: [
      { en: 'Company websites & landing pages', so: 'Website shirkadeed & bogag hore' },
      { en: 'Mobile-first, responsive layouts', so: 'Naqshad moobayl-ka ka bilaabata' },
      { en: 'SEO-friendly structure', so: 'Qaab ku habboon SEO' },
    ],
    projects: ['mareeg-softwares'],
    span: 'lg:col-span-2',
  },
  {
    id: 'brand',
    title: { en: 'Branding & UI/UX Design', so: 'Branding & Naqshadda UI/UX' },
    desc: {
      en: 'Brand identity and user experience design in Figma, so your product looks consistent and feels easy to use.',
      so: 'Aqoonsiga summadda iyo naqshadda waayo-aragnimada isticmaalaha oo Figma lagu sameeyo, si alaabtaadu u ahaato mid isku mid ah oo fudud in la isticmaalo.',
    },
    includes: [
      { en: 'Logo & brand identity', so: 'Logo & aqoonsiga summadda' },
      { en: 'User flows, wireframes & prototypes', so: 'Socodka isticmaalaha, wireframes & prototypes' },
      { en: 'Design systems in Figma', so: 'Design system Figma ah' },
    ],
    projects: ['fh-glow', 'dalabplus'],
    span: 'lg:col-span-2',
  },
];

const copy = {
  eyebrow: { en: 'Services', so: 'Adeegyada' },
  title: { en: 'What I Do', so: 'Waxa Aan Qabto' },
  intro: {
    en: 'Design, develop and deliver: one engineer from the first idea to a product people use.',
    so: 'Naqshadee, dhis oo gaarsii: hal injineer oo laga bilaabo fikradda koowaad ilaa alaab dadku isticmaalaan.',
  },
  seen: { en: 'See it in', so: 'Ka eeg' },
  cta: { en: 'Start a Project', so: 'Bilow Mashruuc' },
} satisfies Record<string, T>;

function ServiceIcon({ id }: { id: IconId }) {
  const p = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  switch (id) {
    case 'webDesign':
      return (
        <svg {...p}>
          <rect x='3' y='4' width='18' height='12' rx='1.5' />
          <path d='M2 20h20M10 8 8 10l2 2M14 8l2 2-2 2' />
        </svg>
      );
    case 'erp':
      return (
        <svg {...p}>
          <rect x='3' y='3' width='18' height='5' rx='1.2' />
          <rect x='3' y='10' width='18' height='5' rx='1.2' />
          <rect x='3' y='17' width='18' height='4' rx='1.2' />
          <path d='M7 5.5h.01M7 12.5h.01M7 19h.01' />
        </svg>
      );
    case 'apps':
      return (
        <svg {...p}>
          <rect x='6' y='2' width='12' height='20' rx='2.5' />
          <path d='M11 18h2' />
        </svg>
      );
    case 'webDev':
      return (
        <svg {...p}>
          <circle cx='12' cy='12' r='9' />
          <path d='M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z' />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <path d='M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.9 1.8-1.9 0-1.4-1.2-1.7-1.2-2.9 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z' />
          <circle cx='7.5' cy='11' r='1' />
          <circle cx='10' cy='7' r='1' />
          <circle cx='14.5' cy='7' r='1' />
        </svg>
      );
  }
}

export default function Services() {
  const { t } = useLang();
  return (
    <section id='services' aria-labelledby='services-title' className='relative scroll-mt-28 overflow-hidden bg-forest-900 py-24'>
      <div className='relative z-10 mx-auto max-w-7xl px-6'>
        <Reveal>
          <div className='flex flex-wrap items-end justify-between gap-6'>
            <div>
              <p className='text-sm font-semibold uppercase tracking-widest text-accent'>{t(copy.eyebrow)}</p>
              <h2 id='services-title' className='mt-3 font-display text-4xl font-extrabold tracking-tight text-cream md:text-5xl'>
                {t(copy.title)}
              </h2>
              <p className='mt-4 max-w-xl text-lg leading-relaxed text-cream/70'>{t(copy.intro)}</p>
            </div>
            <Link
              href='/#contact'
              className='inline-flex min-h-[48px] items-center rounded-full bg-bordo px-6 text-sm font-bold text-cream transition-colors duration-200 hover:bg-bordo-light'
            >
              {t(copy.cta)}
            </Link>
          </div>
        </Reveal>

        <div className='mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6'>
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06} className={`h-full ${s.span}`}>
              <article className='group flex h-full flex-col rounded-glass border border-cream/10 bg-forest-700/50 p-7 transition-colors duration-200 hover:border-[#A66A43]/60'>
                <span className='flex h-12 w-12 items-center justify-center rounded-2xl bg-[#A66A43]/20 text-[#D9A27A] ring-1 ring-[#A66A43]/40'>
                  <ServiceIcon id={s.id} />
                </span>
                <h3 className='mt-5 font-display text-xl font-bold text-cream'>{t(s.title)}</h3>
                <p className='mt-2 leading-relaxed text-cream/70'>{t(s.desc)}</p>
                <ul className='mt-4 space-y-1.5'>
                  {s.includes.map((x) => (
                    <li key={x.en} className='flex items-center gap-2 text-sm text-cream/80'>
                      <span aria-hidden='true' className='text-[#C98B5E]'>
                        ✓
                      </span>
                      {t(x)}
                    </li>
                  ))}
                </ul>
                <div className='mt-auto flex flex-wrap items-center gap-2 pt-5 text-xs'>
                  <span className='font-semibold uppercase tracking-wider text-cream/50'>{t(copy.seen)}</span>
                  {s.projects.map((slug) => {
                    const p = projects.find((x) => x.slug === slug);
                    if (!p) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/projects/${slug}`}
                        className='rounded-full border border-cream/15 px-3 py-1 font-semibold text-cream/85 transition-colors hover:border-cream/40 hover:text-cream'
                      >
                        {p.name.split(/\s[–—-]\s/)[0]}
                      </Link>
                    );
                  })}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
