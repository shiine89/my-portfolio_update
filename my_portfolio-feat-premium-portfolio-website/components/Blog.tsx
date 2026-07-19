import Reveal from '@/components/Reveal';
import { posts } from '@/lib/data';

export default function Blog() {
  return (
    <section id='blog' className='scroll-mt-28 py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <Reveal>
          <p className='text-sm font-semibold uppercase tracking-widest text-ink-400'>Blog</p>
          <h2 className='mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl'>Writing & Thinking</h2>
          <div className='mt-5 flex flex-wrap gap-2'>
            {['Development', 'Design', 'AI', 'Startups', 'Technology'].map((c) => (
              <span key={c} className='glass rounded-full px-4 py-1.5 text-xs font-semibold text-ink-600'>
                {c}
              </span>
            ))}
          </div>
        </Reveal>

        <div className='mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.07} className='h-full'>
              <article className='group glass flex h-full flex-col rounded-glass p-6 shadow-lux-sm transition duration-500 hover:-translate-y-1.5 hover:shadow-lux'>
                <p className='text-xs font-semibold uppercase tracking-widest text-ink-400'>{p.category}</p>
                <h3 className='mt-3 flex-1 font-display text-lg font-bold leading-snug tracking-tight transition group-hover:text-ink-900'>
                  <a href='#'>{p.title}</a>
                </h3>
                <div className='mt-4 flex flex-wrap gap-2'>
                  {p.tags.map((t) => (
                    <span key={t} className='rounded-full bg-mist-100 px-3 py-1 text-xs font-semibold text-ink-600'>
                      {t}
                    </span>
                  ))}
                </div>
                <div className='mt-5 flex items-center justify-between border-t border-ink-900/5 pt-4 text-xs text-ink-400'>
                  <span>
                    {p.read} · {p.views}
                  </span>
                  <button type='button' className='font-semibold text-ink-600 transition hover:text-ink-900' aria-label={`Share ${p.title}`}>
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
