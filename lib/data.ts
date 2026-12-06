/**
 * The card-level facts for each project. Everything a case study shows
 * (problem, workflow, features, screens) lives in lib/projectDetails.ts.
 */
/**
 * The card-level facts for each project. Everything a case study shows
 * (problem, workflow, features, screens) lives in lib/projectDetails.ts.
 * Names follow the Mareeg Softwares website so both portfolios say the same thing.
 */
export type Project = {
  slug: string;
  num: string;
  name: string;
  /** 'app' projects lead the Featured Work section with a phone showcase. */
  kind: 'app' | 'web';
  /** Card and case-study cover image. */
  image: string;
  /** Brand mark shown on the card and case study, when the product has one. */
  logo?: string;
  /** Real app screens for the phone showcase (apps only). */
  screens?: string[];
  platforms?: string[];
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: 'hoyihel',
    num: '01',
    name: 'HoyiHel – Real Estate Marketplace',
    kind: 'app',
    image: '/projects/hoyihel/villa.jpg',
    logo: '/projects/hoyihel/icon.jpg',
    screens: ['/projects/hoyihel/categories-map.jpg', '/projects/hoyihel/home.jpg', '/projects/hoyihel/plans.jpg'],
    platforms: ['Android', 'iOS', 'Web', 'Windows'],
    gradient: 'from-emerald-100 via-lime-50 to-white',
  },
  {
    slug: 'fh-glow',
    num: '02',
    name: 'FH Glow – Skincare Shopping App',
    kind: 'app',
    image: '/projects/fhglow/cover.jpg',
    logo: '/projects/fhglow/icon.png',
    screens: ['/projects/fhglow/product.jpg', '/projects/fhglow/home.jpg', '/projects/fhglow/tracking.jpg'],
    platforms: ['Android', 'iOS'],
    gradient: 'from-lime-100 via-green-50 to-white',
  },
  {
    slug: 'mareeg-softwares',
    num: '03',
    name: 'Mareeg Softwares – Company Website',
    kind: 'web',
    image: '/projects/mareeg/site.jpg',
    logo: '/projects/mareeg/icon.png',
    gradient: 'from-stone-900 via-stone-800 to-stone-900',
  },
  {
    slug: 'ptms',
    num: '04',
    name: 'PTMS – Puntland Teacher Management',
    kind: 'web',
    image: '/projects/ptms/portal.jpg',
    gradient: 'from-blue-100 via-sky-50 to-white',
  },
  {
    slug: 'somali-quizlet',
    num: '05',
    name: 'Somali Quizlet',
    kind: 'web',
    image: '/projects/quizlet/class.jpg',
    logo: '/projects/quizlet/logo.png',
    gradient: 'from-sky-100 via-white to-white',
  },
  {
    slug: 'dalabplus',
    num: '06',
    name: 'DalabPlus – Digital Menu',
    kind: 'web',
    image: '/projects/dalabplus/restaurant.jpg',
    gradient: 'from-amber-100 via-orange-50 to-white',
  },
];

export const services = [
  { num: '01', title: 'Full-Stack Development', desc: 'Scalable web platforms and SaaS systems engineered for growth, reliability and speed.', span: 'lg:col-span-4' },
  { num: '02', title: 'Mobile App Development', desc: 'Cross-platform applications with native-quality experiences.', span: 'lg:col-span-2' },
  { num: '03', title: 'UI/UX Design', desc: 'Research-driven product experiences that convert, retain and delight.', span: 'lg:col-span-2' },
  { num: '04', title: 'Backend Engineering', desc: 'APIs, architecture and infrastructure built to scale securely.', span: 'lg:col-span-2' },
  { num: '05', title: 'AI & Data Solutions', desc: 'Analytics, automation and intelligence embedded into products.', span: 'lg:col-span-2' },
  { num: '06', title: 'MVP Development', desc: 'Rapid startup product launches, from idea to market in weeks, not months.', span: 'lg:col-span-4' },
];

export const stackGroups = [
  { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind'] },
  { name: 'Backend', items: ['Node.js', 'Express', 'Django'] },
  { name: 'Database', items: ['MongoDB', 'PostgreSQL', 'Firebase'] },
  { name: 'Design', items: ['Figma', 'Adobe XD'] },
  { name: 'AI', items: ['TensorFlow', 'Python', 'Machine Learning'] },
  { name: 'DevOps', items: ['Git', 'Docker', 'Cloud'] },
];

export const experiences = [
  { role: 'Founder & Product Builder', period: '2024 — Present', desc: 'Leading product strategy, engineering and design for self-built platforms across real estate, retail and education.' },
  { role: 'AI & Data Specialist', period: '2023 — 2024', desc: 'Built predictive analytics pipelines and machine learning features powering business intelligence products.' },
  { role: 'Full-Stack Developer', period: '2022 — 2023', desc: 'Delivered end-to-end SaaS products: architecture, APIs, databases and polished frontends.' },
  { role: 'UI/UX Designer', period: '2021 — 2022', desc: 'Designed research-driven interfaces and design systems for startups and agencies.' },
  { role: 'Backend Engineer', period: '2020 — 2021', desc: 'Engineered secure REST APIs, authentication systems and data models built for scale.' },
  { role: 'Frontend Engineer', period: '2019 — 2020', desc: 'Crafted responsive, high-performance interfaces with React and modern tooling.' },
];

export const journey = [
  {
    year: '2024',
    text: {
      en: 'Shipped my first production interfaces and discovered a love for building.',
      so: 'Waxaan soo saaray naqshadihii ugu horreeyay ee si dhab ah loo isticmaalo, waxaana jeclaaday dhisidda.',
    },
  },
  {
    year: '2025',
    text: {
      en: 'Expanded into design and backend engineering, learning to think in whole products.',
      so: 'Waxaan u gudbay naqshadaynta iyo injineerinka backend-ka, waxaana bartay inaan ka fikiro alaab dhammaystiran.',
    },
  },
  {
    year: '2025',
    text: {
      en: 'Specialised in AI and data, embedding intelligence into the software I build.',
      so: 'Waxaan ku takhasusay AI iyo xogta, anigoo caqli ku daraya software-ka aan dhiso.',
    },
  },
  {
    year: '2026',
    text: {
      en: 'Building and launching full platforms as a founder and product engineer.',
      so: 'Waxaan dhisayaa oo daah-furayaa madallo dhammaystiran anigoo ah aasaase iyo injineer alaabeed.',
    },
  },
];

export const testimonials = [
  { name: 'Ahmed Yusuf', role: 'CEO, HoyiHel', quote: 'Shiine shipped our mobile app from zero to App Store in twelve weeks. The map experience alone outperformed everything else we tested with diaspora users.', rating: 5 },
  { name: 'Dr. Hawa Abdullahi', role: 'Director General, Ministry of Education', quote: 'The teacher registration system gave Somalia its first authoritative national workforce record. Verification cycle dropped from six weeks to four days.', rating: 5 },
  { name: 'Mohamed Ali', role: 'Principal, Banadir Secondary School', quote: 'Our students now compete weekly on the leaderboard and ask to use the platform. Daily study time more than doubled in a single term.', rating: 5 },
  { name: 'Sahra Abdirahman', role: 'Owner, Jazeera Seafood Restaurant', quote: 'Our Friday rush runs smoother than ever, and I update the menu myself in under a minute. Customers love the photos and our table turnover is up.', rating: 5 },
];

export const faqs = [
  { q: 'What kind of projects do you take on?', a: 'I build full digital products: SaaS platforms, marketplaces, internal operations systems, mobile apps and AI-powered dashboards. I am most valuable on projects that need both strong engineering and product thinking, from architecture to polished UI.' },
  { q: 'How does an engagement usually start?', a: 'With a discovery call. We map your goals, constraints and timeline, then I deliver a clear proposal covering scope, milestones, technology choices and pricing before any work begins.' },
  { q: 'How long does an MVP take?', a: 'Most MVPs ship in four to eight weeks depending on scope. I work in weekly cycles with demos at every step, so you see real progress, not status reports.' },
  { q: 'Do you handle design as well as development?', a: 'Yes. I cover the full product lifecycle: research, UX flows, UI design, frontend, backend, databases and deployment. One accountable owner, no hand-off gaps.' },
  { q: 'What does collaboration look like during a project?', a: 'You get a shared roadmap, weekly demos and direct async communication. Decisions and trade-offs are documented so you always know what is being built and why.' },
  { q: 'Do you provide support after launch?', a: 'Every project includes a stabilisation period after launch, and I offer ongoing retainers for maintenance, monitoring and iterative feature development.' },
];
