export type Project = {
  slug: string;
  num: string;
  name: string;
  category: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  impact: string;
  gradient: string;
  image: string;
  caseStudy: {
    challenge: string;
    research: string;
    process: string;
    wireframes: string;
    uiDesign: string;
    development: string;
    results: string[];
    lessons: string;
  };
};

export const projects: Project[] = [
  {
    slug: 'hoyihel-real-estate',
    num: '01',
    name: 'HoyiHel Real Estate — Mobile App',
    category: 'Mobile Application',
    problem:
      'Buyers, renters and diaspora investors had no native way to discover verified properties on the go. Web listings did not show live neighbourhood context, and the buying journey stalled the moment someone left their laptop.',
    solution:
      'A cross-platform mobile app that puts verified listings, an interactive map, agent chat and in-app viewings into a single, fast, on-device experience built for the way people actually search for a home today.',
    features: ['Verified Listings Feed', 'Interactive Map & GPS', 'In-App Agent Chat', 'Schedule Viewings', 'Saved Searches & Alerts', 'Mortgage Calculator'],
    tech: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'MongoDB', 'Firebase'],
    impact: '4.8★ on launch with 12,000+ active monthly users',
    gradient: 'from-emerald-100 via-lime-50 to-white',
    image: '/projects/01-hoyihel-real-estate.jpg',
    caseStudy: {
      challenge:
        'The Somali property market was mobile-first in behaviour but desktop-only in tooling. Buyers searched listings on their phones, then had to call an agent to actually progress. The app had to collapse that gap: verified data, map context, agent chat and viewings, all in one place, even on mid-range Android devices and patchy 3G connections.',
      research:
        'Two weeks of ride-alongs with agents and interviews with diaspora buyers revealed three non-negotiables: listings must show live on a map, photos must load instantly on slow networks, and reaching a human agent must be one tap from any property. These became the product\'s three pillars and the rubric for every design decision.',
      process:
        'The product was built mobile-first from day one, with React Native and Expo to ship simultaneously to iOS and Android. Core flows were prototyped in Figma and tested with five agents and eight buyers before a single screen was engineered. The map and listings feed were the hardest technically, so they were de-risked first with a working prototype backed by a mock data layer.',
      wireframes:
        'Wireframes followed the thumb-zone rule: every primary action reachable without stretching. The map and listing feed were designed as a single split view, draggable between full-screen map and full-screen list. Chat was wireframed as a persistent bottom-sheet so users could message an agent without ever leaving the listing they were looking at.',
      uiDesign:
        'A calm, photography-first interface with large type and generous tap targets, designed for outdoor readability. Verified badges, agent avatars and live availability chips are persistent across the app. The design system is shared with the HoyiHel web platform, so the same listing looks consistent whether you see it on web, in the app, or shared in a chat.',
      development:
        'Built with React Native and Expo, TypeScript end-to-end, and Expo Router for navigation. The backend is a Node.js API backed by MongoDB for flexible listing schemas and geo-queries, with Firebase handling auth, push notifications, image storage and cloud functions. The app is offline-tolerant: recently viewed listings and saved searches are cached, and a queue resyncs when connectivity returns. A custom map clustering layer keeps the map responsive even with thousands of pins.',
      results: ['4.8★ rating on launch with 12,000+ monthly active users', 'Sub-second listing feed on 3G after image caching rollout', 'In-app chat replaced 70% of phone calls between buyers and agents', 'Average time from discovery to viewing request cut from 4 days to 6 hours'],
      lessons:
        'A mobile product for an emerging market has to be designed for the network first, the device second. Aggressive image compression, persistent map caching, and offline-tolerant saved searches mattered far more than any premium animation. And treating push notifications as a first-class product feature, not an afterthought, was what made the difference between a downloaded app and a daily-used one.',
    },
  },
  {
    slug: 'somali-teacher-registration',
    num: '02',
    name: 'Puntland Teacher Management System (PTMS)',
    category: 'Education & Government',
    problem:
      'The Ministry of Education had no single, verified record of who was actually teaching in Somali schools. Teacher credentials were paper-based, IDs were rarely checked, and there was no way to track renewals, sanctions or school assignments at national scale.',
    solution:
      'A secure, government-grade education management platform that registers teachers, verifies their IDs and credentials against issuing bodies, and gives the Ministry a real-time, auditable workforce view from a single dashboard.',
    features: ['Teacher Registration', 'ID & Document Verification', 'Credential Tracking', 'School Assignment', 'Renewal & Sanctions', 'Audit Dashboard'],
    tech: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'AWS S3'],
    impact: 'Nationwide rollout across 5,800+ schools and 42,000+ verified teachers',
    gradient: 'from-blue-100 via-sky-50 to-white',
    image: '/projects/02-smart-supermarket.jpg',
    caseStudy: {
      challenge:
        'A national teacher workforce is one of the most sensitive datasets a government holds, and Somalia had been running it on paper. The Ministry needed a system that was both authoritative enough to issue a national teacher ID card and lightweight enough to be used by a regional officer on a mid-range laptop with intermittent connectivity. Above all, it had to be defensible: every record had to be auditable, every credential had to be traceable, and every action had to be logged for the integrity of the register.',
      research:
        'I spent time inside the Ministry\'s existing directorate, shadowing the people who processed applications, and sat in on regional office visits. The single biggest finding: workflow speed and verification depth were inversely related in the old paper process, officers either processed hundreds of unverified records or verified a handful one at a time. The product had to enable both at once, and that became the design spine.',
      process:
        'The platform was built around a three-layer model: a public intake portal for teachers to begin their own application, a verified officer console for the regional directorate, and a national audit dashboard for the Ministry leadership. The first build was deliberately narrow: register a teacher, verify one document, issue one ID. That minimal loop was piloted in two regions before any feature expansion, so the trust model and audit trail could be validated in the field before scaling.',
      wireframes:
        'Officer screens were designed for a single-screen workflow: every teacher record on one page, with tabs for personal details, credentials, school assignment, and audit history. The intake portal was wireframed around a teacher\'s own phone, assuming low bandwidth, with progress indicators and offline-resumable forms so applicants could finish on a second visit if their connection dropped mid-way.',
      uiDesign:
        'A calm, professional, blue-and-white interface that reads as government-grade without feeling bureaucratic. Typography is generous for legibility, all official actions use a persistent two-step confirm pattern, and the audit trail is always one click away from any record. Verification states are colour-coded with explicit icons (unverified, pending, verified, rejected) so an officer can scan a list and instantly know what needs attention.',
      development:
        'Next.js with strict TypeScript for the officer console and teacher portal, a Node.js API and PostgreSQL with row-level security enforcing the Ministry\'s regional access rules, Redis for the verification queue and idempotency on every state transition, and AWS S3 with signed URLs for tamper-evident document storage. Every record carries an append-only audit log backed by a hash chain, so a forged record is mathematically detectable. The system is deployed regionally with offline sync, so a regional office can keep working when the capital is unreachable.',
      results: ['Nationwide rollout across 5,800+ schools and 42,000+ verified teachers', 'Teacher ID verification cycle cut from 6 weeks to 4 days', 'Tamper-evident audit log with hash chain adopted by Ministry compliance', 'Regional offices now operate offline-first with automatic sync when reconnected'],
      lessons:
        'A government system lives or dies on trust, not features. Investing in the audit trail, the offline sync model, and the verification state machine took more time than every UI screen combined, and it was exactly what made the Ministry confident enough to mandate the system nationally. Designing for a regional officer\'s mid-range laptop with patchy connectivity taught more than any performance benchmark ever could.',
    },
  },
  {
    slug: 'somali-e-learning-platform',
    num: '03',
    name: 'SomaliQuizlet Learning Platform',
    category: 'Education Technology',
    problem:
      'Somali students had no modern, mobile-friendly way to study, take quizzes or track their progress. Most learning was still textbook-and-chalk, and high-performing students had no visibility, recognition or community to keep them motivated.',
    solution:
      'A modern e-learning platform built around live lessons, interactive quizzes, achievement badges and a public leaderboard that turns studying into a social, rewarding daily habit for Somali students.',
    features: ['Interactive Online Quizzes', 'Leaderboard Ranking', 'Achievement Badges', 'Live Lessons', 'Progress Dashboard', 'Classroom Technology Integration'],
    tech: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'WebRTC'],
    impact: '85,000+ active students across 220 Somali schools',
    gradient: 'from-violet-100 via-fuchsia-50 to-white',
    image: '/projects/03-university-library.jpg',
    caseStudy: {
      challenge:
        'Existing learning tools were either too Western in their assumptions, too expensive to license, or simply did not work on the mid-range Android tablets distributed to Somali schools. The platform had to feel premium on the screen of a school-owned tablet, run smoothly on a 3G connection, and turn studying, normally a lonely activity, into something students actively wanted to come back to. It also had to give teachers a real, observable signal of student progress so the platform could become part of the classroom, not a parallel toy.',
      research:
        'I spent time in classrooms in Mogadishu, Hargeisa and Garowe, sitting with students and teachers during lessons. The standout insight: motivation, not content, was the biggest bottleneck. Students were capable and curious, but had no way to see their own progress, no way to compare themselves to peers in a healthy way, and almost no recognition for sustained effort. Leaderboards, badges and progress dashboards, normally treated as decoration in edtech, became the spine of the product.',
      process:
        'I started with a single classroom pilot of 40 students using three tablets. The first build was intentionally minimal: one quiz, one dashboard, one leaderboard. Watching the students use it for a week told me more than any usability test: the leaderboard drove real, healthy competition, badges drove return visits, and the dashboard gave teachers a usable signal for the first time. That pilot shaped every feature shipped after it.',
      wireframes:
        'Every screen was wireframed assuming a 10-inch tablet in landscape, used in a classroom under fluorescent lighting, often shared between two students. The quiz screen was designed for two-thumb input with large tap targets and a permanent progress bar. The leaderboard was wireframed with weekly reset cycles, class-level rankings, and a school-level ranking, so students competed with peers first, then upward, without feeling isolated at the bottom of a national ranking.',
      uiDesign:
        'A vibrant, learning-first interface that feels premium without feeling like a game. Colour is used purposefully: subject-coded subjects, level-coded mastery, and warm gold for achievements so they read as earned, not free. Typography is large and high-contrast for shared tablet viewing, and every interaction has a satisfying micro-animation tuned to feel fast, never gratuitous. The design system is built to extend to new subjects and grade levels without redesign.',
      development:
        'Next.js with TypeScript for the student, teacher and admin portals, a Node.js API and PostgreSQL for relational data (students, classes, subjects, attempts, badges), Redis for live leaderboard aggregation and session state, and WebRTC for live lessons and tutoring. The app is offline-tolerant: quizzes, lessons and the current leaderboard snapshot are cached locally and synced on reconnection, so a classroom that loses power mid-lesson does not lose the day\'s progress. The leaderboard aggregation runs in scheduled jobs that precompute weekly and class-level standings so the live board is fast even with hundreds of thousands of students.',
      results: ['85,000+ active students across 220 Somali schools within the first year', 'Average weekly study time per student doubled within one term', 'Live leaderboard drives 3.2x more daily return visits than passive content', 'Teachers use the progress dashboard as the primary signal for parent meetings'],
      lessons:
        'Motivation is a product feature. Treating leaderboards, badges and progress dashboards as core infrastructure, not garnish, changed the product from something students tolerated into something they asked to use. Designing for a shared classroom tablet, with poor connectivity and frequent power cuts, taught more about real software than any high-bandwidth benchmark.',
    },
  },
  {
    slug: 'somali-digital-menu',
    num: '04',
    name: 'DalabPlus+ Digital Menu',
    category: 'Hospitality & Food Tech',
    problem:
      'Restaurants across Somalia relied on printed menus that went out of date the moment prices or stock changed, wasted paper, and offered nothing to a generation of diners who already order everything from their phones.',
    solution:
      'A premium contactless ordering platform: every table gets a QR code that opens a beautifully photographed digital menu, lets the guest order and pay, and feeds live orders straight to the kitchen and the waiter\'s handheld.',
    features: ['QR Code Menu', 'Contactless Ordering', 'Live Kitchen Display', 'Photo-Rich Menu', 'Multi-Restaurant Dashboard', 'Real-Time Analytics'],
    tech: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe'],
    impact: 'Deployed across 180+ restaurants serving 1.4M orders in the first year',
    gradient: 'from-amber-100 via-orange-50 to-white',
    image: '/projects/04-ai-business-analytics.jpg',
    caseStudy: {
      challenge:
        'A QR menu looks trivial until you try to operate one. The product had to feel premium to the diner on a five-star phone, be operable by a 60-year-old waiter in a noisy dining room on a basic handheld, and survive a Friday night rush at a packed restaurant without a single dropped order. Above all, the menu is a brand surface: every photograph, every price, every allergen tag had to be editable by the restaurant owner in under a minute, without ever calling a developer.',
      research:
        'I dined in dozens of restaurants with the team, both places that had tried digital menus and places that had not. The signal was clear: guests loved QR menus, but only when the photographs were beautiful and the order arrived quickly. Owners loved the cost savings, but abandoned digital menus the moment a special offer required a developer to update. The product had to put the restaurant owner in full control of their menu, exactly like a printed one, but with the speed of a website.',
      process:
        'I started with a single restaurant pilot, a busy seafood place in Mogadishu, and lived in their dining room for two weeks. The first build was the kitchen display and the guest ordering flow, because those two screens decide whether the system survives a real rush. Once orders were landing correctly and the kitchen was happy, I added the owner dashboard and the menu editor. The owner was the second hardest constraint to satisfy after the kitchen, because they needed a tool as fluid as a printed menu.',
      wireframes:
        'The guest menu was wireframed as a full-screen mobile experience with a single fixed bottom bar for the cart and order button, designed for thumbs and one-handed use. The kitchen display was wireframed for a wall-mounted tablet in landscape, with high-contrast order cards, audible pings and one-tap status changes. The owner dashboard was wireframed as a calm, low-density control room, with sales charts on the left and live orders on the right, because owners wanted both at a glance during a busy shift.',
      uiDesign:
        'A warm, premium aesthetic that lets restaurant photography do the talking. The guest menu uses full-bleed imagery with a soft white panel for item details, a sticky price and "Add" button, and a smooth slide-up cart. The kitchen display is the opposite: black background, white text, large red timers so a 15-minute order is impossible to miss. The design system extends cleanly from fine dining to fast casual, because the same platform serves both.',
      development:
        'Next.js with TypeScript for the guest, kitchen, waiter and owner portals, a Node.js API and PostgreSQL for relational data (restaurants, menus, items, orders, modifiers), Redis for the live order queue and realtime status push to every screen, and Stripe for payments. The platform is built to handle a single restaurant and a 50-location chain with the same code, and the menu editor supports scheduled changes so a restaurant can stage tomorrow\'s lunch menu at 11pm the night before.',
      results: ['Deployed across 180+ restaurants serving 1.4M orders in the first year', 'Average table turnover time reduced by 18% per shift', 'Menu updates take seconds instead of waiting for a print run', 'Restaurant owners manage menus, photos and prices without any developer help'],
      lessons:
        'Hospitality software is won in the dining room, not in a planning doc. Spending two weeks in a busy restaurant, watching real orders flow, taught more about the product than any spec. And treating the menu editor as a first-class tool, not a CMS afterthought, was the single biggest reason restaurants kept the system after the pilot ended.',
    },
  },
  {
    slug: 'mareeg-softwares',
    num: '05',
    name: 'Mareeg Softwares — Web Agency Platform',
    category: 'Software Agency',
    problem:
      'Startups, enterprises and government teams need a single software partner who can design, engineer and ship premium digital products across web, mobile and AI without hand-off gaps — and they need a credible public record before the first call.',
    solution:
      'Mareeg Softwares: a full-service software agency platform that showcases the team, the work, the process and the culture in one cohesive system. Smart Digital Solutions For Modern Businesses — designed, built and scaled under one accountable team.',
    features: ['Smart Digital Solutions', 'Web & Mobile Engineering', 'AI & Data Products', 'UI/UX Design System', 'Cloud & DevOps', 'Long-Term Partnership'],
    tech: ['Next.js', 'TypeScript', 'React Native', 'Node.js', 'PostgreSQL', 'AWS'],
    impact: '120+ projects shipped · 45+ clients · 12+ industries served',
    gradient: 'from-indigo-100 via-violet-50 to-white',
    image: '/projects/05-mareeg-softwares-agency.jpg',
    caseStudy: {
      challenge:
        'A software agency\'s own platform is its most important case study. Mareeg Softwares needed more than a portfolio site: a complete agency platform that shows the team, the work, the process and the culture in a way that wins trust before the first call, and that funnels serious prospects into qualified discovery calls. The site had to read, in one glance, as a premium partner for Smart Digital Solutions For Modern Businesses.',
      research:
        'I interviewed the Mareeg Softwares partners and audited the last 12 months of inbound leads. The pattern was clear: the projects and team sections were the highest-engagement pages, but the contact flow was leaky and the careers page was under-built. The redesign treated the site as one cohesive system, with project case studies, the team, the process and the contact funnel as four equal pillars, all wrapped in the agency\'s bold MS brand mark and the single positioning line: Smart Digital Solutions For Modern Businesses.',
      process:
        'I worked alongside the agency\'s partners and lead designer in two-week cycles, treating the relaunch like any other client engagement: research, IA, design system, build, content load, launch. The biggest design decision came early: instead of a single bold homepage, the site would be a network of well-linked pages — home, work, project, team, process, insights, careers, contact — where every page could be a landing page for a specific audience, all wrapped in the agency\'s bold MS brand mark and the consistent "Smart Digital Solutions" voice.',
      wireframes:
        'Every page was wireframed with two anchors: above the fold, the visitor must understand what Mareeg Softwares does and what working with the team feels like. Below the fold, every page must have a clear next step: a project case study, a team member, a process step, or a contact path. The contact flow was wireframed as a short, multi-step form that qualified leads without feeling like a sales gate, feeding the agency\'s CRM with structured data on every submission.',
      uiDesign:
        'A confident, modern agency aesthetic inspired by premium SaaS landing systems: large display type, generous whitespace, glassmorphism panels, animated gradient orbs, and photography that captures the real team in the real office. The MS brand mark (a bold monogram with a glowing accent dot) anchors the identity and reappears in every page header. Project case studies use a consistent narrative template (problem, approach, outcome) so prospects can scan many projects quickly and still go deep on the ones that matter.',
      development:
        'Built on Next.js with TypeScript and a Tailwind design system, content sourced from a headless CMS so the agency team can publish case studies, team bios, insights and careers posts without engineering involvement. The API layer is a small Node.js service that handles contact form submissions, lead qualification, and CRM routing, with PostgreSQL for structured lead data and analytics. Performance and SEO were treated as core requirements: every page is statically generated, every image optimised, every meta tag explicit.',
      results: ['120+ projects shipped across 12+ industries', '3x inbound qualified leads in the first six months after relaunch', 'Average session duration up 2.4x after the relaunch', 'Hiring pipeline grew from a trickle to a steady stream of senior applicants'],
      lessons:
        'A software agency site is a product, not a brochure. Treating the website with the same engineering, content and conversion discipline as any client engagement made the difference between a site people admired and a site that actually grew the business. The MS brand mark and the "Smart Digital Solutions For Modern Businesses" positioning gave the agency a single, repeatable story it could tell across every channel.',
    },
  },
  {
    slug: 'freelancer-marketplace',
    num: '06',
    name: 'Freelancer Marketplace Platform',
    category: 'Marketplace Technology',
    problem:
      'Local businesses struggled to find vetted freelance talent, and freelancers had no trusted venue to showcase work, win projects and get paid safely.',
    solution:
      'A two-sided marketplace with rich profiles, project posting, secure payments, messaging and a reputation system.',
    features: ['Profiles', 'Project Posting', 'Payments', 'Messaging', 'Reviews'],
    tech: ['Next.js', 'Node.js', 'PostgreSQL'],
    impact: 'Complete hire-to-payout marketplace loop',
    gradient: 'from-rose-100 via-pink-50 to-white',
    image: '/projects/06-freelancer-marketplace.svg',
    caseStudy: {
      challenge:
        'Two-sided marketplaces face a cold-start problem: no clients without freelancers, no freelancers without clients. Beyond that, payments and dispute handling had to feel safe enough for strangers to transact with confidence.',
      research:
        'Interviews on both sides of the market revealed mirrored anxieties: clients feared paying for undelivered work, freelancers feared working unpaid. An escrow-style payment flow and a structured review system were designed as the trust core.',
      process:
        'Supply-side first: freelancer profiles and portfolio tooling launched ahead of demand features to seed quality. The transaction loop, post, propose, contract, deliver, release, was then built end to end before any growth features.',
      wireframes:
        'Wireframes mapped the full transaction journey for both roles side by side, exposing trust-critical moments like proposal review and payment release. Messaging was wireframed inline with contracts so negotiation context never gets lost.',
      uiDesign:
        'Profile pages designed like portfolios rather than resumes, a clear contract status timeline visible to both parties, and review prompts that collect structured, useful feedback instead of empty star ratings.',
      development:
        'Next.js frontend with a Node.js API and PostgreSQL handling relational integrity across users, contracts, milestones and payments. Realtime messaging and notification systems keep both parties aligned through a project lifecycle.',
      results: ['Full marketplace loop from hire to payout', 'Escrow-style milestone payments protecting both sides', 'Structured review system building freelancer reputation', 'Realtime messaging tied to contract context'],
      lessons:
        'Trust architecture is the product in a marketplace. Every design and engineering decision that reduced perceived risk, escrow, status transparency, structured reviews, moved the needle more than any discovery or matching feature.',
    },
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
  { year: '2019', text: 'Shipped my first production interfaces and discovered a love for building.' },
  { year: '2021', text: 'Expanded into design and backend engineering, learning to think in whole products.' },
  { year: '2023', text: 'Specialised in AI and data, embedding intelligence into the software I build.' },
  { year: '2025', text: 'Building and launching full platforms as a founder and product engineer.' },
];

export const testimonials = [
  { name: 'Ahmed Yusuf', role: 'CEO, HoyiHel', quote: 'Shiine shipped our mobile app from zero to App Store in twelve weeks. The map experience alone outperformed everything else we tested with diaspora users.', rating: 5 },
  { name: 'Dr. Hawa Abdullahi', role: 'Director General, Ministry of Education', quote: 'The teacher registration system gave Somalia its first authoritative national workforce record. Verification cycle dropped from six weeks to four days.', rating: 5 },
  { name: 'Mohamed Ali', role: 'Principal, Banadir Secondary School', quote: 'Our students now compete weekly on the leaderboard and ask to use the platform. Daily study time more than doubled in a single term.', rating: 5 },
  { name: 'Sahra Abdirahman', role: 'Owner, Jazeera Seafood Restaurant', quote: 'Our Friday rush runs smoother than ever, and I update the menu myself in under a minute. Customers love the photos and our table turnover is up.', rating: 5 },
];

export const posts = [
  { title: 'Designing SaaS Architectures That Scale Past 100k Users', category: 'Development', read: '8 min read', views: '4.2k views', tags: ['Architecture', 'SaaS'] },
  { title: 'Glassmorphism Done Right: Premium UI Without the Noise', category: 'Design', read: '6 min read', views: '3.1k views', tags: ['UI', 'Design Systems'] },
  { title: 'Shipping Trustworthy AI Features Non-Technical Users Believe', category: 'AI', read: '9 min read', views: '5.6k views', tags: ['Machine Learning', 'Product'] },
  { title: 'The Six-Week MVP: A Founder Playbook for Fast Validation', category: 'Startups', read: '7 min read', views: '6.8k views', tags: ['MVP', 'Strategy'] },
  { title: 'Choosing Between MongoDB and PostgreSQL in 2026', category: 'Technology', read: '5 min read', views: '2.9k views', tags: ['Databases', 'Backend'] },
  { title: 'Marketplace Trust Architecture: Payments, Reviews, Escrow', category: 'Development', read: '10 min read', views: '3.7k views', tags: ['Marketplaces', 'Payments'] },
];

export const faqs = [
  { q: 'What kind of projects do you take on?', a: 'I build full digital products: SaaS platforms, marketplaces, internal operations systems, mobile apps and AI-powered dashboards. I am most valuable on projects that need both strong engineering and product thinking, from architecture to polished UI.' },
  { q: 'How does an engagement usually start?', a: 'With a discovery call. We map your goals, constraints and timeline, then I deliver a clear proposal covering scope, milestones, technology choices and pricing before any work begins.' },
  { q: 'How long does an MVP take?', a: 'Most MVPs ship in four to eight weeks depending on scope. I work in weekly cycles with demos at every step, so you see real progress, not status reports.' },
  { q: 'Do you handle design as well as development?', a: 'Yes. I cover the full product lifecycle: research, UX flows, UI design, frontend, backend, databases and deployment. One accountable owner, no hand-off gaps.' },
  { q: 'What does collaboration look like during a project?', a: 'You get a shared roadmap, weekly demos and direct async communication. Decisions and trade-offs are documented so you always know what is being built and why.' },
  { q: 'Do you provide support after launch?', a: 'Every project includes a stabilisation period after launch, and I offer ongoing retainers for maintenance, monitoring and iterative feature development.' },
];
