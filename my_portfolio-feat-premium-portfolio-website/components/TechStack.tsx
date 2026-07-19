import Reveal from '@/components/Reveal';
import { stackGroups } from '@/lib/data';

export default function TechStack() {
  return (
    <section className='py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <Reveal>
          <p className='text-sm font-semibold uppercase tracking-widest text-ink-400'>Tech Stack</p>
          <h2 className='mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl'>The Skill Ecosystem</h2>
        </Reveal>

        <div className='mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {stackGroups.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.06}>
              <div className='group glass h-full rounded-glass p-6 shadow-lux-sm transition duration-500 hover:-translate-y-1 hover:shadow-lux'>
                <h3 className='font-display text-sm font-bold uppercase tracking-widest text-ink-400 transition group-hover:text-ink-900'>
                  {g.name}
                </h3>
                <div className='mt-4 flex flex-wrap gap-2'>
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className='neu rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-ink-600 transition duration-300 hover:text-ink-900 hover:shadow-glow'
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
