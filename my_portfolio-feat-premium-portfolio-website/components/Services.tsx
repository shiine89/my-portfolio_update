import Reveal from '@/components/Reveal';
import { services } from '@/lib/data';

export default function Services() {
  return (
    <section id='services' className='scroll-mt-28 py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <Reveal>
          <p className='text-sm font-semibold uppercase tracking-widest text-ink-400'>Services</p>
          <h2 className='mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl'>
            What I Build For Businesses
          </h2>
        </Reveal>

        <div className='mt-12 grid gap-5 lg:grid-cols-6'>
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className={s.span}>
              <article className='group glass relative h-full overflow-hidden rounded-glass p-7 shadow-lux-sm transition duration-500 hover:-translate-y-1.5 hover:shadow-lux'>
                <div
                  className='absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl transition duration-500 group-hover:bg-accent/25'
                  aria-hidden='true'
                />
                <p className='font-display text-sm font-bold text-ink-400 transition group-hover:text-ink-900'>{s.num}</p>
                <h3 className='mt-4 font-display text-xl font-bold tracking-tight'>{s.title}</h3>
                <p className='mt-2 leading-relaxed text-ink-600'>{s.desc}</p>
                <span className='mt-5 inline-block h-1 w-8 rounded-full bg-accent/50 transition-all duration-500 group-hover:w-16 group-hover:bg-accent' />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
