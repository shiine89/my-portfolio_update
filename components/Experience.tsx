'use client';

import Reveal from '@/components/Reveal';
import SkillIcon from '@/components/SkillIcon';
import { experience, expertise, internships, softSkills, type Job, type SoftSkill } from '@/lib/experience';
import { useLang, type T } from '@/lib/i18n';

const copy = {
  eyebrow: { en: 'Career', so: 'Xirfadda' },
  title: { en: 'Work Experience & Internships', so: 'Khibradda Shaqo & Tababbarrada' },
  intro: {
    en: 'Engineering leadership at Mareeg Softwares, freelance product work, and the operations and data roles that taught me how organisations really run.',
    so: 'Hoggaaminta injineerinka ee Mareeg Softwares, shaqo alaabeed oo madax-bannaan, iyo doorarka hawlaha iyo xogta ee i baray sida hay’aduhu dhab ahaan u shaqeeyaan.',
  },
  professional: { en: 'Professional Experience', so: 'Khibradda Xirfadeed' },
  internships: { en: 'Internships', so: 'Tababbarrada' },
  additional: { en: 'Additional roles', so: 'Doorar kale' },
  tech: { en: 'Technologies', so: 'Tignoolajiyada' },
  skills: { en: 'Skills', so: 'Xirfadaha' },
  expertise: { en: 'Technical Expertise', so: 'Aqoonta Farsamada' },
  category: { en: 'Category', so: 'Qaybta' },
  main: { en: 'Main skills', so: 'Xirfadaha muhiimka ah' },
  soft: { en: 'Soft Skills', so: 'Xirfadaha Shakhsiga' },
} satisfies Record<string, T>;

function SoftIcon({ id }: { id: SoftSkill['id'] }) {
  const p = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  const paths: Record<SoftSkill['id'], JSX.Element> = {
    problem: <path d='M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z' />,
    communication: <path d='M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12ZM8.5 12h.01M12 12h.01M15.5 12h.01' />,
    leadership: <path d='M12 3 14.6 8.3 20.5 9.2 16.2 13.3 17.2 19.2 12 16.4 6.8 19.2 7.8 13.3 3.5 9.2 9.4 8.3Z' />,
    project: <path d='M8 3v3M16 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM8 13l2.5 2.5L16 11' />,
    critical: <path d='M12 3v3M12 18v3M4.6 6.6l2.1 2.1M17.3 15.3l2.1 2.1M3 12h3M18 12h3M4.6 17.4l2.1-2.1M17.3 8.7l2.1-2.1M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z' />,
    adapt: <path d='M4 12a8 8 0 0 1 13.7-5.7L20 8.6M20 4v4.6h-4.6M20 12a8 8 0 0 1-13.7 5.7L4 15.4M4 20v-4.6h4.6' />,
    time: <path d='M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z' />,
    client: <path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8' />,
  };
  return <svg {...p}>{paths[id]}</svg>;
}

function JobCard({ job, index }: { job: Job; index: number }) {
  const { t } = useLang();
  const technical = job.tech.some((x) => /React|Flutter|Node|JavaScript|Laravel|SQL|API/.test(x));
  return (
    <Reveal delay={index * 0.06}>
      <article className='relative rounded-glass border border-cream/10 bg-forest-700/50 p-6 shadow-lux-sm transition-colors duration-200 hover:border-cream/25 sm:p-7'>
        <header className='flex flex-wrap items-start justify-between gap-x-6 gap-y-3'>
          <div className='flex items-center gap-4'>
            {job.logo && (
              // Light tile: several logos have dark lettering that would vanish on the green card.
              <span className='flex h-16 min-w-[64px] max-w-[150px] shrink-0 items-center justify-center rounded-2xl bg-[#FBF7F2] px-2.5 py-2 shadow-lux-sm'>
                <img src={job.logo} alt={`${job.company} logo`} className='h-full w-auto object-contain' loading='lazy' />
              </span>
            )}
            <div>
              <h4 className='font-display text-xl font-bold text-cream'>{t(job.title)}</h4>
              <p className='mt-1 font-semibold text-copper-light'>{job.company}</p>
            </div>
          </div>
          <div className='text-sm text-cream/65 sm:text-right'>
            <p>
              <time dateTime={job.start}>{t(job.period)}</time>
            </p>
            <p>
              {t(job.type)}
              {job.location ? ` · ${t(job.location)}` : ''}
            </p>
          </div>
        </header>

        <p className='mt-4 leading-relaxed text-cream/80'>{t(job.summary)}</p>

        <ul className='mt-4 space-y-2'>
          {job.bullets.map((b) => (
            <li key={b.en} className='flex gap-3 leading-relaxed text-cream/80'>
              <span aria-hidden='true' className='mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper' />
              <span>{t(b)}</span>
            </li>
          ))}
        </ul>

        {job.extraRoles && (
          <div className='mt-6 rounded-2xl border border-[#A66A43]/40 bg-[#A66A43]/10 p-5'>
            <h5 className='text-xs font-bold uppercase tracking-widest text-[#E2B48F]'>{t(copy.additional)}</h5>
            <ul className='mt-4 grid gap-4 sm:grid-cols-2'>
              {job.extraRoles.map((r) => (
                <li key={r.title.en} className='flex gap-3'>
                  <span aria-hidden='true' className='mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#C98B5E]' />
                  <div>
                    <p className='font-display text-lg font-bold leading-snug text-[#F0C9A6]'>{t(r.title)}</p>
                    <p className='mt-1 text-sm leading-relaxed text-cream/75'>{t(r.desc)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className='mt-5 flex flex-wrap items-center gap-2 border-t border-cream/10 pt-4'>
          <span className='mr-1 text-xs font-bold uppercase tracking-widest text-cream/50'>
            {technical ? t(copy.tech) : t(copy.skills)}
          </span>
          {job.tech.map((x) => (
            <span key={x} className='rounded-full border border-cream/15 bg-cream/5 px-3 py-1 text-xs font-semibold text-cream/85'>
              {x}
            </span>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

export default function Experience() {
  const { t } = useLang();
  return (
    <section id='experience' aria-labelledby='experience-title' className='relative scroll-mt-28 overflow-hidden bg-forest-900 py-24'>
      <div className='relative z-10 mx-auto max-w-5xl px-6'>
        <Reveal>
          <p className='text-sm font-semibold uppercase tracking-widest text-accent'>{t(copy.eyebrow)}</p>
          <h2 id='experience-title' className='mt-3 font-display text-4xl font-bold tracking-tight text-cream md:text-5xl'>
            {t(copy.title)}
          </h2>
          <p className='mt-4 max-w-2xl text-lg leading-relaxed text-cream/70'>{t(copy.intro)}</p>
        </Reveal>

        <h3 className='mt-14 font-display text-2xl font-bold text-cream'>{t(copy.professional)}</h3>
        <div className='mt-6 space-y-5'>
          {experience.map((job, i) => (
            <JobCard key={job.company} job={job} index={i} />
          ))}
        </div>

        <h3 className='mt-16 font-display text-2xl font-bold text-cream'>{t(copy.internships)}</h3>
        <div className='mt-6 space-y-5'>
          {internships.map((job, i) => (
            <JobCard key={job.company} job={job} index={i} />
          ))}
        </div>

        <Reveal>
          <h3 className='mt-16 font-display text-2xl font-bold text-cream'>{t(copy.expertise)}</h3>
        </Reveal>
        <Reveal delay={0.05}>
          <div className='mt-6 overflow-hidden rounded-glass border border-cream/10'>
            <table className='w-full text-left'>
              <caption className='sr-only'>{t(copy.expertise)}</caption>
              <thead className='bg-forest-700/70 text-xs uppercase tracking-widest text-cream/60'>
                <tr>
                  <th scope='col' className='w-36 px-5 py-3 font-bold sm:w-44'>
                    {t(copy.category)}
                  </th>
                  <th scope='col' className='px-5 py-3 font-bold'>
                    {t(copy.main)}
                  </th>
                </tr>
              </thead>
              <tbody className='divide-y divide-cream/10 bg-forest-700/30'>
                {expertise.map((g) => (
                  <tr key={g.category.en}>
                    <th scope='row' className='px-5 py-4 align-top font-semibold text-cream'>
                      {t(g.category)}
                    </th>
                    <td className='px-5 py-4'>
                      <ul className='flex flex-wrap gap-2'>
                        {g.skills.map((s) => (
                          <li
                            key={s.name}
                            className='inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 py-1 pl-1 pr-3 text-sm font-semibold text-cream/90'
                          >
                            <span className='flex h-7 w-7 items-center justify-center rounded-full bg-cream-100'>
                              <SkillIcon icon={s.icon} size={16} />
                            </span>
                            {s.name}
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal>
          <h3 className='mt-14 font-display text-2xl font-bold text-cream'>{t(copy.soft)}</h3>
        </Reveal>
        <ul className='mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {softSkills.map((s, i) => (
            <Reveal key={s.id} delay={0.03 * i} className='h-full'>
              <li className='flex h-full flex-col rounded-glass-sm border border-cream/10 bg-forest-700/40 p-5'>
                <span className='flex h-10 w-10 items-center justify-center rounded-xl bg-[#A66A43]/20 text-[#D9A27A] ring-1 ring-[#A66A43]/40'>
                  <SoftIcon id={s.id} />
                </span>
                <span className='mt-3 font-semibold text-cream'>{t(s.name)}</span>
                <span className='mt-1 text-sm leading-relaxed text-cream/65'>{t(s.note)}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
