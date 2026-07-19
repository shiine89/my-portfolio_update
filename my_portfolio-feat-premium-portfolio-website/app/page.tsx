import Hero from '@/components/Hero';
import About from '@/components/About';
import Achievements from '@/components/Achievements';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import TechStack from '@/components/TechStack';
import Experience from '@/components/Experience';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Achievements />
      <Services />
      <Projects />
      <TechStack />
      <Experience />
      <Testimonials />
      <Blog />
      <FAQ />
      <Contact />
    </main>
  );
}
