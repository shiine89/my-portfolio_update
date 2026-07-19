import Reveal from '@/components/Reveal';
import { journey } from '@/lib/data';

export default function About() {
  return (
    <section id='about' className='scroll-mt-28 py-24'>
      <div className='mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2'>
        <div>
          <Reveal>
            <p className='text-sm font-semibold uppercase tracking-widest text-ink-400'>About</p>
            <h2 className='mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl'>
              The Engineer Behind The Products
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className='mt-6 leading-relaxed text-ink-600'>
              I am a product-minded engineer. Before writing a line of code, I ask what business problem we are actually
              solving, who feels the pain, and what success looks like in numbers. That mindset has shaped everything I
              build, from real estate marketplaces to AI analytics platforms.
            </p>
            <p className='mt-4 leading-relaxed text-ink-600'>
              My work spans the entire product lifecycle: research, UX, interface design, system architecture, databases,
              APIs and machine learning. Owning the full stack means there are no hand-off gaps, decisions stay coherent
              from whiteboard to production.
            </p>
            <p className='mt-4 leading-relaxed text-ink-600'>
              I am happiest at the intersection of engineering rigor and product innovation: turning ambiguous ideas into
              scalable systems that real businesses depend on every day.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className='mt-8 flex flex-wrap gap-2'>
              {['Problem-Solving', 'Product Thinking', 'Engineering Mindset', 'Business Understanding', 'Innovation'].map((t) => (
                <span key={t} className='glass rounded-full px-4 py-1.5 text-xs font-semibold text-ink-600'>
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className='relative'>
          <div className='absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-accent via-ink-900/15 to-transparent' aria-hidden='true' />
          <ul className='space-y-8'>
            {journey.map((j, i) => (
              <Reveal key={j.year} delay={i * 0.1}>
                <li className='relative pl-10'>
                  <span className='absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-white shadow-glow' />
                  <p className='font-display text-sm font-bold text-ink-400'>{j.year}</p>
                  <p className='mt-1 leading-relaxed text-ink-600'>{j.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
