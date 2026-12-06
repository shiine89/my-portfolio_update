'use client';

import { Fragment } from 'react';
import Reveal from '@/components/Reveal';
import { journey } from '@/lib/data';
import { useLang, type T } from '@/lib/i18n';

const stats: Array<{ label: T; value: string }> = [
  { label: { en: 'Projects Delivered', so: 'Mashaariic La Dhammeeyey' }, value: '18+' },
  { label: { en: 'Clients Served', so: 'Macaamiil La Shaqeeyey' }, value: '12+' },
  { label: { en: 'Years Experience', so: 'Sannado Khibrad Ah' }, value: '3+' },
  { label: { en: 'Client Satisfaction', so: 'Qanacsanaanta Macaamiisha' }, value: '99%' },
];

const copy = {
  eyebrow: { en: 'About', so: 'Ku Saabsan' },
  titleLead: { en: 'Building Digital Products.', so: 'Dhisidda Alaab Dijitaal Ah.' },
  titleAccent: { en: 'Engineering Real Solutions.', so: 'Injineerinka Xalal Dhab Ah.' },
  sloganLabel: { en: 'My motto', so: 'Halku-dhiggayga' },
  journey: { en: 'My journey', so: 'Socdaalkayga' },
} satisfies Record<string, T>;

// **double asterisks** mark the phrases set in bold.
const paragraphs: T[] = [
  {
    en: 'I am a **Full-Stack Software Engineer, Mobile App Developer, and Product Builder** passionate about transforming complex ideas into practical, scalable digital solutions. As a **Full-Stack Software Engineer**, I focus on building technology that solves real-world problems, improves business operations, and creates meaningful digital experiences.',
    so: 'Waxaan ahay **Injineer Software Full-Stack, Horumariye App Moobayl, iyo Dhise Alaabeed** oo xiise u qaba inuu fikradaha adag u beddelo xalal dijitaal ah oo wax-ku-ool ah oo kori kara. Anigoo ah **Injineer Software Full-Stack**, waxaan diiradda saaraa dhisidda tignoolajiyad xallisa dhibaatooyinka dhabta ah, hagaajisa hawlaha ganacsiga, oo abuurta waayo-aragnimo dijitaal ah oo macno leh.',
  },
  {
    en: 'My approach goes beyond writing code. I start by understanding the problem, identifying user needs, and designing solutions that deliver real value. From SaaS platforms and enterprise management systems to mobile applications and digital marketplaces, I build products with purpose, usability, and long-term scalability in mind.',
    so: 'Habkaygu wuu ka gudbaa qorista koodka. Waxaan ku bilaabaa fahamka dhibaatada, aqoonsiga baahiyaha isticmaalaha, iyo naqshadaynta xalal qiime dhab ah keena. Laga bilaabo madallada SaaS iyo nidaamyada maamulka shirkadaha ilaa apps moobayl iyo suuqyo dijitaal ah, waxaan dhisaa alaab ujeeddo leh, si fudud loo isticmaalo, oo mustaqbalka fog kori karta.',
  },
  {
    en: 'I work across the software development lifecycle, including UI/UX design, frontend and backend engineering, mobile application development, API integration, database architecture, and deployment. My technology stack includes **React, Next.js, TypeScript, Node.js, Python, Flutter, Dart, PostgreSQL, Supabase, and Firebase**.',
    so: 'Waxaan ka shaqeeyaa wareegga horumarinta software-ka oo dhan, oo ay ku jiraan naqshadaynta UI/UX, injineerinka frontend iyo backend, horumarinta apps moobayl, isku-xirka API, qaab-dhismeedka database-ka, iyo daabacaadda. Tignoolajiyada aan isticmaalo waxaa ka mid ah **React, Next.js, TypeScript, Node.js, Python, Flutter, Dart, PostgreSQL, Supabase, iyo Firebase**.',
  },
  {
    en: 'I believe great software is not just about how it looks or how it works — it is about the problems it solves and the impact it creates. My goal is to engineer reliable digital products that help businesses grow, operate smarter, and embrace the future of technology.',
    so: 'Waxaan aaminsanahay in software-ka fiican aanu ahayn oo keliya sida uu u eg yahay ama sida uu u shaqeeyo — waa dhibaatooyinka uu xalliyo iyo saameynta uu abuuro. Hadafkaygu waa inaan dhiso alaab dijitaal ah oo la isku halleyn karo oo ka caawisa ganacsiyada inay koraan, si caqli leh u shaqeeyaan, oo soo dhaweeyaan mustaqbalka tignoolajiyadda.',
  },
];

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((part, i) =>
        i % 2 ? (
          <strong key={i} className='font-semibold text-cream'>
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export default function About() {
  const { t } = useLang();

  return (
    <section id='about' aria-labelledby='about-title' className='relative scroll-mt-28 overflow-hidden bg-forest-850 py-24'>
      <div className='relative z-10 mx-auto grid max-w-7xl items-start gap-14 px-6 lg:grid-cols-[1.35fr_0.65fr]'>
        <div>
          <Reveal>
            <p className='text-sm font-semibold uppercase tracking-widest text-accent'>{t(copy.eyebrow)}</p>
            <h2
              id='about-title'
              className='mt-4 text-balance font-display text-[2.5rem] font-extrabold leading-[1.1] tracking-tight text-cream sm:text-5xl sm:leading-[1.1] lg:text-[4rem] lg:leading-[1.08] xl:text-[4.25rem]'
            >
              {t(copy.titleLead)} <span className='text-[#A66A43]'>{t(copy.titleAccent)}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className='mt-8 max-w-3xl space-y-5 text-base leading-[1.75] text-cream/75 sm:text-[17px]'>
              {paragraphs.map((p) => (
                <p key={p.en}>
                  <Rich text={t(p)} />
                </p>
              ))}
            </div>
          </Reveal>

          {/* Motto, kept in English in both languages as it is the brand line. */}
          <Reveal delay={0.15}>
            <figure className='mt-10 max-w-3xl rounded-glass border border-cream/10 bg-forest-700/50 p-6 sm:p-7'>
              <figcaption className='text-xs font-bold uppercase tracking-widest text-cream/55'>{t(copy.sloganLabel)}</figcaption>
              <p className='mt-2 font-display text-3xl font-extrabold tracking-tight text-cream sm:text-4xl'>
                Design <span className='text-[#A66A43]'>·</span> Develop <span className='text-[#A66A43]'>·</span> Deliver
              </p>
              <p className='mt-2 text-lg italic text-cream/80'>
                Turning <span className='font-semibold not-italic text-[#C98B5E]'>Ideas</span> into Digital{' '}
                <span className='font-semibold not-italic text-[#C98B5E]'>Solutions</span>.
              </p>
            </figure>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className='mt-8 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4'>
              {stats.map((s) => (
                // dt before dd keeps the list valid; flex-col-reverse shows the number first.
                <div key={s.label.en} className='flex flex-col-reverse rounded-glass-sm border border-cream/10 bg-forest-700/40 p-4 text-center'>
                  <dt className='mt-1 text-[11px] uppercase tracking-wide text-cream/60'>{t(s.label)}</dt>
                  <dd className='font-display text-2xl font-bold text-cream'>{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Career timeline, as it was before the About rewrite. */}
        <div className='lg:pt-16'>
          <Reveal>
            <h3 className='mb-8 text-xs font-bold uppercase tracking-widest text-cream/55'>{t(copy.journey)}</h3>
          </Reveal>
          <div className='relative'>
          <div className='absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-[#A66A43] via-cream/15 to-transparent' aria-hidden='true' />
          <ol className='space-y-8'>
            {journey.map((j, i) => (
              <Reveal key={`${j.year}-${i}`} delay={i * 0.1}>
                <li className='relative pl-10'>
                  <span className='absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#A66A43] bg-[#A66A43]' />
                  <p className='font-display text-sm font-bold text-[#C98B5E]'>
                    <time dateTime={j.year}>{j.year}</time>
                  </p>
                  <p className='mt-1 leading-relaxed text-cream/75'>{t(j.text)}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
