'use client';

import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { posts } from '@/lib/posts';
import { useLang, type T } from '@/lib/i18n';

const copy = {
  eyebrow: { en: 'Blog', so: 'Maqaallo' },
  title: { en: 'Technology, Apps & Innovation', so: 'Tignoolajiyad, Apps & Hal-abuur' },
  intro: {
    en: 'Notes from building web platforms and mobile apps: what works, what I use, and what I learned shipping it.',
    so: 'Qoraallo ka yimid dhisidda madallo web ah iyo apps moobayl: waxa shaqeeya, waxa aan isticmaalo, iyo waxa aan ka bartay daabacaadda.',
  },
  read: { en: 'Read article', so: 'Akhri maqaalka' },
  minutes: { en: 'min read', so: 'daqiiqo akhris' },
} satisfies Record<string, T>;

export function formatDate(iso: string, lang: 'en' | 'so') {
  return new Date(iso).toLocaleDateString(lang === 'so' ? 'so-SO' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function Blog() {
  const { t, lang } = useLang();
  return (
    <section id='blog' className='relative scroll-mt-28 overflow-hidden bg-forest-900 py-24'>
      <div className='relative z-10 mx-auto max-w-6xl px-6'>
        <Reveal>
          <p className='text-sm font-semibold uppercase tracking-widest text-accent'>{t(copy.eyebrow)}</p>
          <h2 className='mt-3 font-display text-3xl font-bold tracking-tight text-cream md:text-4xl'>{t(copy.title)}</h2>
          <p className='mt-4 max-w-2xl leading-relaxed text-cream/70'>{t(copy.intro)}</p>
        </Reveal>

        <div className='mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.07} className='h-full'>
              <Link
                href={`/blog/${p.slug}`}
                className='group flex h-full flex-col rounded-glass border border-cream/10 bg-forest-700/50 p-6 shadow-lux-sm transition-[border-color,transform] duration-300 ease-out hover:-translate-y-1 hover:border-cream/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'
              >
                <div className='flex items-center justify-between gap-3'>
                  <span className='rounded-full bg-bordo px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cream'>
                    {t(p.category)}
                  </span>
                  <span className='text-xs text-cream/55'>
                    {p.readMinutes} {t(copy.minutes)}
                  </span>
                </div>
                <h3 className='mt-4 font-display text-lg font-bold leading-snug tracking-tight text-cream'>{t(p.title)}</h3>
                <p className='mt-3 flex-1 text-sm leading-relaxed text-cream/70'>{t(p.excerpt)}</p>
                <div className='mt-4 flex flex-wrap gap-2'>
                  {p.tags.map((tag) => (
                    <span key={tag} className='rounded-full bg-cream/10 px-3 py-1 text-xs font-semibold text-cream/70'>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className='mt-5 flex items-center justify-between border-t border-cream/10 pt-4 text-xs text-cream/55'>
                  <time dateTime={p.date}>{formatDate(p.date, lang)}</time>
                  <span className='inline-flex items-center gap-1.5 font-semibold text-cream'>
                    {t(copy.read)}
                    <span aria-hidden='true' className='transition-transform duration-200 group-hover:translate-x-1'>
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
