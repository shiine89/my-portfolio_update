'use client';

import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import About from '@/components/About';
import Services from '@/components/Services';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';

// Footer is rendered once by the root layout, so it is not repeated here.
export default function Home() {
  return (
    <main className='bg-forest-850 text-cream selection:bg-accent/30'>
      <Hero />
      <About />
      <Services />
      <Projects />
      <Experience />
      <Blog />
      <Contact />
    </main>
  );
}
