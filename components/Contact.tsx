'use client';

import { useState } from 'react';
import Reveal from '@/components/Reveal';
import Magnetic from '@/components/Magnetic';
import { useLang, type T } from '@/lib/i18n';

// Errors hold bilingual copy, so switching language also translates a visible error.
type Errors = { name?: T; email?: T; message?: T };

const copy = {
  eyebrow: { en: 'Contact', so: 'Xiriir' },
  title: { en: "Let's Build Something Exceptional", so: 'Aan Dhisno Wax Gaar Ah' },
  intro: {
    en: 'Have a product idea, a system that needs scaling, or a business problem worth solving? Tell me about it, I reply within one business day.',
    so: 'Ma haysaa fikrad alaab, nidaam u baahan in la ballaariyo, ama dhibaato ganacsi oo mudan in la xalliyo? Iiga warran, waxaan kuugu jawaabayaa hal maalin shaqo gudaheed.',
  },
  book: { en: 'Book a call on my calendar', so: 'Ka ballanso wicitaan jadwalkayga' },
  name: { en: 'Your name', so: 'Magacaaga' },
  email: { en: 'Your email', so: 'Email-kaaga' },
  message: { en: 'Tell me about your project...', so: 'Iiga warran mashruucaaga...' },
  messageLabel: { en: 'Project details', so: 'Faahfaahinta mashruuca' },
  send: { en: 'Send Message', so: 'Dir Fariinta' },
  sentTitle: { en: 'Message sent', so: 'Fariinta waa la diray' },
  sentBody: {
    en: 'Thanks for reaching out. I will get back to you within one business day.',
    so: 'Mahadsanid inaad la soo xiriirtay. Waxaan kuugu soo jawaabi doonaa hal maalin shaqo gudaheed.',
  },
  errName: { en: 'Please enter your name.', so: 'Fadlan geli magacaaga.' },
  errEmail: { en: 'Please enter a valid email address.', so: 'Fadlan geli email sax ah.' },
  errMessage: { en: 'Tell me a bit more about your project.', so: 'Wax yar oo dheeraad ah iiga sheeg mashruucaaga.' },
} satisfies Record<string, T>;

const channels = [
  { label: 'Email', value: 'abdilaahishiine9@gmail.com', href: 'mailto:abdilaahishiine9@gmail.com' },
  { label: 'WhatsApp', value: 'Chat on WhatsApp', href: 'https://wa.me/252905816269?text=Soo DHowow' },
  { label: 'LinkedIn', value: '/in/eng-shiine', href: 'https://www.linkedin.com/in/eng-shiine-5a716729a' },
  { label: 'GitHub', value: '@shiine89', href: 'https://github.com/shiine89' },
];

export default function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = copy.errName;
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = copy.errEmail;
    if (form.message.trim().length < 10) e.message = copy.errMessage;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) setSent(true);
  };

  const inputCls = (err?: T) =>
    `glass w-full rounded-glass-sm px-5 py-4 text-sm outline-none transition placeholder:text-cream/20 bg-[#14504B]/40 text-cream ${
      err ? 'ring-1 ring-rose-400' : 'focus:ring-1 focus:ring-accent'
    }`;

  return (
    <section id='contact' className='mesh-bg scroll-mt-28 py-24 relative overflow-hidden bg-[#0B2F2D]'>
      <div className='absolute top-0 right-0 w-full h-full bg-accent/5 blur-[120px] pointer-events-none' />
      <div className='mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2 relative z-10'>
        <div className='flex flex-col justify-center'>
          <Reveal>
            <p className='text-sm font-semibold uppercase tracking-widest text-accent'>{t(copy.eyebrow)}</p>
            <h2 className='mt-3 font-display text-3xl font-bold tracking-tight text-cream md:text-4xl'>{t(copy.title)}</h2>
            <p className='mt-5 max-w-md leading-relaxed text-cream/65'>{t(copy.intro)}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <Magnetic>
              <a
                href='#'
                className='mt-8 inline-flex items-center gap-3 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-forest-900 transition duration-300 hover:bg-cream-100 hover:shadow-glow'
              >
                <span className='h-2 w-2 animate-pulse rounded-full bg-forest-600' />
                {t(copy.book)}
              </a>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className='mt-10 grid gap-3 sm:grid-cols-2'>
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className='glass block rounded-glass-sm p-4 transition duration-300 hover:-translate-y-0.5 hover:bg-cream/10 hover:shadow-lux-sm border border-cream/10 bg-[#14504B]/40'
                  >
                    <p className='text-xs font-semibold uppercase tracking-widest text-accent'>{c.label}</p>
                    <p className='mt-1 text-sm font-semibold text-cream'>{c.value}</p>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className='glass rounded-glass-lg p-8 shadow-lux border border-cream/10 bg-[#14504B]/60 backdrop-blur-xl'>
            {sent ? (
              <div className='flex h-full min-h-[320px] flex-col items-center justify-center text-center'>
                <span className='flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-2xl text-accent'>✓</span>
                <h3 className='mt-5 font-display text-xl font-bold text-cream'>{t(copy.sentTitle)}</h3>
                <p className='mt-2 max-w-xs text-sm text-cream/65'>{t(copy.sentBody)}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className='space-y-4'>
                  <div>
                    <label htmlFor='name' className='sr-only'>{t(copy.name)}</label>
                    <input
                      id='name'
                      type='text'
                      placeholder={t(copy.name)}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputCls(errors.name)}
                    />
                    {errors.name && <p className='mt-1.5 pl-2 text-xs text-rose-400'>{t(errors.name)}</p>}
                  </div>
                  <div>
                    <label htmlFor='email' className='sr-only'>{t(copy.email)}</label>
                    <input
                      id='email'
                      type='email'
                      placeholder={t(copy.email)}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputCls(errors.email)}
                    />
                    {errors.email && <p className='mt-1.5 pl-2 text-xs text-rose-400'>{t(errors.email)}</p>}
                  </div>
                  <div>
                    <label htmlFor='message' className='sr-only'>{t(copy.messageLabel)}</label>
                    <textarea
                      id='message'
                      rows={5}
                      placeholder={t(copy.message)}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputCls(errors.message)} resize-none`}
                    />
                    {errors.message && <p className='mt-1.5 pl-2 text-xs text-rose-400'>{t(errors.message)}</p>}
                  </div>
                </div>
                <Magnetic>
                  <button
                    type='submit'
                    className='mt-6 w-full rounded-full bg-bordo px-6 py-4 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-bordo-light'
                  >
                    {t(copy.send)}
                  </button>
                </Magnetic>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
