import Reveal from '@/components/Reveal';
import { experiences } from '@/lib/data';

export default function Experience() {
  return (
    <section id='experience' className='scroll-mt-28 py-24'>
      <div className='mx-auto max-w-4xl px-6'>
        <Reveal>
          <p className='text-sm font-semibold uppercase tracking-widest text-ink-400'>Experience</p>
          <h2 className='mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl'>The Journey So Far</h2>
        </Reveal>

        <div className='relative mt-14'>
          <div
            className='absolute bottom-4 left-[11px] top-4 w-px bg-gradient-to-b from-accent via-ink-900/15 to-transparent md:left-1/2'
            aria-hidden='true'
          />
          <ul className='space-y-10'>
            {experiences.map((e, i) => (
              <Reveal key={e.role} delay={i * 0.07}>
                <li className={`relative flex md:w-1/2 ${i % 2 === 0 ? 'md:ml-auto md:pl-12' : 'md:pr-12'} pl-12 md:pl-12 ${i % 2 !== 0 ? 'md:pl-0' : ''}`}>
                  <span
                    className={`absolute top-2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-white shadow-glow ${
                      i % 2 === 0 ? 'left-1 md:-left-[7px]' : 'left-1 md:left-auto md:-right-[7px]'
                    }`}
                  />
                  <div className='glass w-full rounded-glass p-6 shadow-lux-sm transition duration-500 hover:-translate-y-1 hover:shadow-lux'>
                    <p className='text-xs font-semibold uppercase tracking-widest text-ink-400'>{e.period}</p>
                    <h3 className='mt-2 font-display text-lg font-bold tracking-tight'>{e.role}</h3>
                    <p className='mt-2 text-sm leading-relaxed text-ink-600'>{e.desc}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
