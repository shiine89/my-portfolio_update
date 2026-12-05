'use client';

import { useState } from 'react';
import Reveal from '@/components/Reveal';
import Magnetic from '@/components/Magnetic';

type Errors = { name?: string; email?: string; message?: string };

const channels = [
  { label: 'Email', value: 'Abdilaahishiine9@gmail.com', href: 'mailto:hello@engshiine.dev' },
  { label: 'WhatsApp', value: 'Chat on WhatsApp', href: 'https://wa.me/252905816269?text=Soo DHowow' },
  { label: 'LinkedIn', value: '/in/engshiine', href: '#' },
  { label: 'GitHub', value: '@engshiine', href: 'https://github.com/shiine89' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10) e.message = 'Tell me a bit more about your project.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) setSent(true);
  };

  const inputCls = (err?: string) =>
    `glass w-full rounded-glass-sm px-5 py-4 text-sm outline-none transition placeholder:text-white/20 bg-[#002147]/40 text-white ${
      err ? 'ring-1 ring-rose-400' : 'focus:ring-1 focus:ring-accent'
    }`;

  return (
    <section id='contact' className='mesh-bg scroll-mt-28 py-24 relative overflow-hidden bg-[#001a3a]'>
      <div className='absolute top-0 right-0 w-full h-full bg-accent/5 blur-[120px] pointer-events-none' />
      <div className='mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2 relative z-10'>
        <div className='flex flex-col justify-center'>
          <Reveal>
            <p className='text-sm font-semibold uppercase tracking-widest text-accent/70'>Contact</p>
            <h2 className='mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl'>
              Let&apos;s Build Something Exceptional
            </h2>
            <p className='mt-5 max-w-md leading-relaxed text-white/60'>
              Have a product idea, a system that needs scaling, or a business problem worth solving? Tell me about it, I
              reply within one business day.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <Magnetic>
              <a
                href='#'
                className='mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition duration-300 hover:bg-accent hover:shadow-glow'
              >
                <span className='h-2 w-2 animate-pulse rounded-full bg-accent' />
                Book a call on my calendar
              </a>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className='mt-10 grid gap-3 sm:grid-cols-2'>
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className='glass block rounded-glass-sm p-4 transition duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-lux-sm border border-white/10 bg-[#002147]/40'
                  >
                    <p className='text-xs font-semibold uppercase tracking-widest text-accent'>{c.label}</p>
                    <p className='mt-1 text-sm font-semibold text-white'>{c.value}</p>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className='glass rounded-glass-lg p-8 shadow-lux border border-white/10 bg-[#002147]/60 backdrop-blur-xl'>
            {sent ? (
              <div className='flex h-full min-h-[320px] flex-col items-center justify-center text-center'>
                <span className='flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-2xl text-accent'>✓</span>
                <h3 className='mt-5 font-display text-xl font-bold text-white'>Message sent</h3>
                <p className='mt-2 max-w-xs text-sm text-white/60'>
                  Thanks for reaching out. I will get back to you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className='space-y-4'>
                  <div>
                    <label htmlFor='name' className='sr-only'>Your name</label>
                    <input
                      id='name'
                      type='text'
                      placeholder='Your name'
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputCls(errors.name)}
                    />
                    {errors.name && <p className='mt-1.5 pl-2 text-xs text-rose-500'>{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor='email' className='sr-only'>Your email</label>
                    <input
                      id='email'
                      type='email'
                      placeholder='Your email'
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputCls(errors.email)}
                    />
                    {errors.email && <p className='mt-1.5 pl-2 text-xs text-rose-500'>{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor='message' className='sr-only'>Project details</label>
                    <textarea
                      id='message'
                      rows={5}
                      placeholder='Tell me about your project...'
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputCls(errors.message)} resize-none`}
                    />
                    {errors.message && <p className='mt-1.5 pl-2 text-xs text-rose-500'>{errors.message}</p>}
                  </div>
                </div>
                <Magnetic>
                  <button
                    type='submit'
                    className='mt-6 w-full rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition duration-300 hover:bg-accent hover:shadow-glow'
                  >
                    Send Message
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
