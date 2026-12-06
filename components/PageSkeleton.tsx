// Shown while a case study or article loads, so a click always gives instant feedback.
export default function PageSkeleton() {
  return (
    <main className='min-h-screen bg-forest-850 pb-24 pt-36' aria-busy='true' aria-label='Loading'>
      <div className='mx-auto max-w-5xl animate-pulse px-6'>
        <div className='h-4 w-40 rounded-full bg-cream/10' />
        <div className='mt-8 h-12 w-3/4 rounded-2xl bg-cream/10' />
        <div className='mt-4 h-12 w-1/2 rounded-2xl bg-cream/10' />
        <div className='mt-10 h-72 rounded-glass-lg bg-cream/5' />
        <div className='mt-10 grid gap-5 md:grid-cols-3'>
          {[0, 1, 2].map((i) => (
            <div key={i} className='h-40 rounded-glass bg-cream/5' />
          ))}
        </div>
      </div>
    </main>
  );
}
