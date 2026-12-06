'use client';

import Link from 'next/link';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { formatDate } from '@/components/Blog';
import { posts, type Post } from '@/lib/posts';
import { useLang, type T } from '@/lib/i18n';

const copy = {
  back: { en: '← Back to blog', so: '← Ku noqo maqaallada' },
  minutes: { en: 'min read', so: 'daqiiqo akhris' },
  by: { en: 'By EnG Shiine', so: 'Qoraa: EnG Shiine' },
  share: { en: 'Share', so: 'La wadaag' },
  copied: { en: 'Link copied', so: 'Link-ga waa la koobiyeeyey' },
  next: { en: 'Read next', so: 'Akhri kan xiga' },
  cta: { en: 'Have an app or platform in mind?', so: 'Ma haysaa fikrad app ama madal?' },
  ctaButton: { en: 'Start a Project', so: 'Bilow Mashruuc' },
} satisfies Record<string, T>;

export default function BlogPost({ post }: { post: Post }) {
  const { t, lang } = useLang();
  const [copied, setCopied] = useState(false);
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: t(post.title), url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Closing the share sheet throws; nothing to report.
    }
  };

  return (
    <main className='mesh-bg min-h-screen bg-forest-850 pb-24 pt-36 text-cream'>
      <article className='mx-auto max-w-3xl px-6'>
        <Reveal>
          <Link
            href='/#blog'
            className='inline-flex min-h-[44px] items-center rounded-full px-1 text-sm font-semibold text-cream/65 transition-colors hover:text-cream'
          >
            {t(copy.back)}
          </Link>
          <div className='mt-6 flex flex-wrap items-center gap-3 text-sm text-cream/65'>
            <span className='rounded-full bg-bordo px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cream'>
              {t(post.category)}
            </span>
            <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            <span aria-hidden='true'>·</span>
            <span>
              {post.readMinutes} {t(copy.minutes)}
            </span>
          </div>
          <h1 className='mt-5 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl'>{t(post.title)}</h1>
          <p className='mt-5 text-lg leading-relaxed text-cream/75'>{t(post.excerpt)}</p>
          <div className='mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-cream/10 py-4'>
            <span className='text-sm font-semibold text-cream/80'>{t(copy.by)}</span>
            <button
              type='button'
              onClick={share}
              className='min-h-[44px] rounded-full border border-cream/20 px-5 text-sm font-semibold text-cream transition-colors hover:bg-cream/10'
            >
              {copied ? t(copy.copied) : t(copy.share)}
            </button>
          </div>
        </Reveal>

        <div className='mt-10 space-y-10'>
          {post.sections.map((s, i) => (
            <Reveal key={s.heading.en} delay={0.03 * i}>
              <section>
                <h2 className='font-display text-2xl font-bold tracking-tight'>{t(s.heading)}</h2>
                {s.body.map((para) => (
                  <p key={para.en} className='mt-4 text-[17px] leading-8 text-cream/80'>
                    {t(para)}
                  </p>
                ))}
              </section>
            </Reveal>
          ))}
        </div>

        <div className='mt-10 flex flex-wrap gap-2'>
          {post.tags.map((tag) => (
            <span key={tag} className='rounded-full bg-cream/10 px-3 py-1 text-xs font-semibold text-cream/70'>
              {tag}
            </span>
          ))}
        </div>

        <Reveal>
          <div className='mt-14 rounded-glass-lg border border-cream/10 bg-bordo/40 p-8 text-center'>
            <p className='font-display text-2xl font-bold'>{t(copy.cta)}</p>
            <Link
              href='/#contact'
              className='mt-5 inline-flex min-h-[48px] items-center rounded-full bg-cream px-7 text-sm font-semibold text-bordo transition-colors hover:bg-cream-100'
            >
              {t(copy.ctaButton)}
            </Link>
          </div>
        </Reveal>

        <section className='mt-16'>
          <h2 className='font-display text-xl font-bold'>{t(copy.next)}</h2>
          <div className='mt-5 grid gap-4 sm:grid-cols-2'>
            {others.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className='rounded-glass-sm border border-cream/10 bg-forest-700/50 p-5 transition-colors hover:border-cream/30'
              >
                <span className='text-xs font-bold uppercase tracking-wider text-cream/55'>{t(p.category)}</span>
                <p className='mt-2 font-semibold leading-snug text-cream'>{t(p.title)}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
