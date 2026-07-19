const links = [
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Behance', href: '#' },
  { label: 'Email', href: 'mailto:Abdilaahishiine9@gmail.com' },
  { label: 'Resume', href: '#' },
];

export default function Footer() {
  return (
    <footer className='px-4 pb-6'>
      <div className='glass mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-glass px-8 py-7 shadow-lux-sm sm:flex-row'>
        <p className='font-display text-sm font-bold tracking-tight'>
          EnG<span className='text-ink-400'>.</span>Shiine
          <span className='ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent' />
        </p>
        <nav aria-label='Footer'>
          <ul className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2'>
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className='text-sm font-medium text-ink-600 transition hover:text-ink-900'>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className='text-xs text-ink-400'>© {new Date().getFullYear()} EnG Shiine. All rights reserved.</p>
      </div>
    </footer>
  );
}
