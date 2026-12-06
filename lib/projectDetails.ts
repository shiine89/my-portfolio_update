import type { T } from '@/lib/i18n';

/** The parts of a system a request travels between, in the order they are drawn. */
export type Lane = 'user' | 'app' | 'api' | 'db' | 'admin' | 'external';

export type WorkflowStep = {
  title: T;
  desc: T;
  /** Who acts and who receives in this step; drawn as the live path in the diagram. */
  from: Lane;
  to: Lane;
  /** What actually happens in the code: a call, query or request. */
  request: string;
  /** What comes back. */
  response: string;
  /** A real screen for this step, when one exists. */
  screen?: string;
};

export type Shot = { src: string; caption: T; /** Phone-shaped screen (tall), shown narrower. */ tall?: boolean };
export type Highlight = { value: string; label: T };

export type ProjectDetails = {
  category: T;
  /** Where the project stands today, in a few words. */
  status: T;
  /** What I did on it. */
  role: T;
  problem: T;
  solution: T;
  outcome: T;
  highlights: Highlight[];
  /** Labels for the parts of this system that appear in "How it works". */
  lanes: Partial<Record<Lane, string>>;
  workflow: WorkflowStep[];
  features: T[];
  tech: string[];
  gallery: Shot[];
  link?: { href: string; label: string };
};

/*
 * Sources: each project's GitHub repository (code, schema, README/spec), the
 * Mareeg Softwares website (src/lib/projects.ts) for names and facts, and the
 * FH Glow design PDF for its screens. Figures appear only where a source states them.
 */
export const projectDetails: Record<string, ProjectDetails> = {
  'mareeg-softwares': {
    category: { en: 'Company Website · Full-Stack', so: 'Website Shirkadeed · Full-Stack' },
    status: { en: 'Live · mareegsoftwares.net', so: 'Live · mareegsoftwares.net' },
    role: { en: 'Co-founder & Lead Software Engineer', so: 'La-aasaase & Injineerka Hoggaamiya Software-ka' },
    problem: {
      en: 'Mareeg Softwares, a software company in Garowe, Puntland, needed one fast and secure home for its services (websites, mobile apps, ERP systems, AI automation and branding) and a portfolio that shows real delivered work and turns visitors into enquiries.',
      so: 'Mareeg Softwares, oo ah shirkad software oo ku taal Garoowe, Puntland, waxay u baahnayd hal website oo degdeg ah oo ammaan ah oo soo bandhiga adeegyadeeda (website, apps moobayl, nidaamyo ERP, AI automation iyo branding) iyo portfolio muujiya shaqo dhab ah oo la dhammeeyey, booqdayaashana u beddela codsiyo.',
    },
    solution: {
      en: 'A full-stack site on TanStack Start (React 19) with Home, About, Services, Projects and Contact. The project portfolio is driven by one typed data file with filters for Mobile Apps, Web Development and Branding, every project has its own case page, and enquiries go through a server route that emails the team.',
      so: 'Website full-stack ah oo ku dhisan TanStack Start (React 19) oo leh Bogga Hore, Ku Saabsan, Adeegyada, Mashaariicda iyo Xiriir. Mashaariicda waxaa maamula hal fayl xog oo nooc leh, oo lagu shaandheeyo Mobile Apps, Web Development iyo Branding; mashruuc kastaa bog gaar ah ayuu leeyahay; codsiyaduna waxay maraan server route oo email u dira kooxda.',
    },
    outcome: {
      en: 'Mareeg now wins work from one credible home online: clients see 11 delivered projects before the first call, enquiries land straight in the team’s inbox, and every update goes live automatically on each push, with no manual deploys and security built in from day one.',
      so: 'Mareeg hadda waxay shaqo ka hesho hal meel online ah oo la isku halleyn karo: macaamiishu waxay arkaan 11 mashruuc oo la dhammeeyey ka hor wicitaanka koowaad, codsiyaduna waxay si toos ah u gaaraan sanduuqa email-ka kooxda, cusboonaysiin kastana si toos ah ayay u baxdaa push kasta kadib, iyadoo aan la gacan ku daabicin, ammaankuna uu ka mid yahay bilowgii hore.',
    },
    highlights: [
      { value: '11', label: { en: 'Projects showcased', so: 'Mashaariic la soo bandhigay' } },
      { value: '5', label: { en: 'Service lines', so: 'Adeegyo' } },
      { value: '2', label: { en: 'Themes', so: 'Mawduucyo' } },
      { value: 'CI/CD', label: { en: 'Deploy on push', so: 'Daabacaad toos ah' } },
    ],
    lanes: { user: 'Visitor', app: 'Website (TanStack Start)', api: 'Server route', db: 'Resend (email)', external: 'Cloudflare Workers' },
    workflow: [
      {
        title: { en: 'Visitor opens the site', so: 'Booqdaha ayaa furaya website-ka' },
        desc: {
          en: 'Pages are rendered on Cloudflare Workers with security headers and a fresh CSP nonce on every request.',
          so: 'Bogagga waxaa lagu sameeyaa Cloudflare Workers, codsi kastana wuxuu helaa madax-ammaan iyo CSP nonce cusub.',
        },
        from: 'user',
        to: 'external',
        request: 'GET https://mareegsoftwares.net/',
        response: '200 OK · SSR · CSP nonce · HSTS · X-Frame-Options: SAMEORIGIN',
      },
      {
        title: { en: 'Explores projects', so: 'Wuxuu eegaa mashaariicda' },
        desc: {
          en: 'The Projects page filters the 11 projects by category without reloading.',
          so: 'Bogga Mashaariicda wuxuu 11-ka mashruuc ku shaandheeyaa qaybaha iyadoo aan bogga dib loo furin.',
        },
        from: 'user',
        to: 'app',
        request: "projects.filter(p => p.filterCat === 'Mobile Apps' || p.alsoIn?.includes('Mobile Apps'))",
        response: 'HoyiHel · Delivery GAS · … (cards with cover, stack and facts)',
      },
      {
        title: { en: 'Opens a case study', so: 'Wuxuu furaa mashruuc' },
        desc: {
          en: 'Each project has its own route with problem, solution, features, stack and gallery.',
          so: 'Mashruuc kastaa route gaar ah ayuu leeyahay oo leh dhibaatada, xalka, astaamaha, tignoolajiyada iyo sawirrada.',
        },
        from: 'app',
        to: 'app',
        request: 'GET /projects/hoyihel  →  route projects_.$slug.tsx',
        response: 'Case page · 7-step listing flow · 4 roles · Flutter + Supabase',
      },
      {
        title: { en: 'Sends an enquiry', so: 'Wuxuu soo diraa codsi' },
        desc: {
          en: 'The contact form posts to a server route that accepts POST only and checks the fields.',
          so: 'Foomka xiriirka wuxuu u dirayaa server route oo aqbala POST oo keliya oo hubiya meelaha.',
        },
        from: 'app',
        to: 'api',
        request: "POST /api/public/contact { name, email, service: 'Mobile Apps', message }",
        response: '200 OK · other methods → 405 Allow: POST',
      },
      {
        title: { en: 'Team gets the email', so: 'Kooxdu waxay heshaa email-ka' },
        desc: {
          en: 'The route sends the enquiry to the team’s inbox through Resend, using server-side secrets.',
          so: 'Route-ku wuxuu codsiga u diraa sanduuqa email-ka kooxda isagoo adeegsanaya Resend iyo sirta server-ka.',
        },
        from: 'api',
        to: 'db',
        request: "fetch('https://api.resend.com/emails', { method: 'POST', … })",
        response: '✓ Delivered to the Mareeg inbox · team follows up',
      },
      {
        title: { en: 'Ships on every push', so: 'Push kasta waa la daabacaa' },
        desc: {
          en: 'A push to main builds with Bun and deploys to Cloudflare Workers automatically.',
          so: 'Push kasta oo main ah wuxuu ku dhismaa Bun, si toos ahna ugu daabacmaa Cloudflare Workers.',
        },
        from: 'app',
        to: 'external',
        request: 'git push origin main  →  bun run build && npx wrangler deploy',
        response: '✓ Deployed to production',
      },
    ],
    features: [
      { en: 'Home, About, Services, Projects & Contact', so: 'Bogga Hore, Ku Saabsan, Adeegyo, Mashaariic & Xiriir' },
      { en: '11 projects with filters and case pages', so: '11 mashruuc oo leh shaandheyn iyo bogag faahfaahin' },
      { en: 'Contact API that emails the team (Resend)', so: 'API xiriir oo email u dira kooxda (Resend)' },
      { en: 'Site chat assistant route', so: 'Route chat caawiye ah' },
      { en: 'Light & dark themes', so: 'Mawduuc iftiin & mugdi' },
      { en: 'Nonce CSP, HSTS & security.txt', so: 'Nonce CSP, HSTS & security.txt' },
      { en: 'Auto-deploy to Cloudflare Workers', so: 'Daabacaad toos ah Cloudflare Workers' },
      { en: 'Unit tests with Vitest', so: 'Tijaabooyin Vitest' },
    ],
    tech: ['TanStack Start', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Supabase', 'Drizzle ORM', 'Zod', 'Resend', 'Framer Motion', 'Three.js', 'Vitest', 'Bun', 'Cloudflare Workers'],
    gallery: [{ src: '/projects/mareeg/site.jpg', caption: { en: 'The Mareeg Softwares homepage', so: 'Bogga hore ee Mareeg Softwares' } }],
    link: { href: 'https://mareegsoftwares.net', label: 'mareegsoftwares.net' },
  },

  ptms: {
    category: { en: 'Government · Education', so: 'Dowladda · Waxbarashada' },
    status: { en: 'Live web portal', so: 'Portal web oo live ah' },
    role: { en: 'Full-stack developer', so: 'Full-stack developer' },
    problem: {
      en: 'Teacher records in Puntland were scattered across spreadsheets and paper files at individual schools and regional offices, which made it hard to verify credentials, plan deployment or see shortages by subject and region.',
      so: 'Diiwaannada macallimiinta Puntland waxay ku kala firidhsanaayeen spreadsheets iyo faylal warqad ah oo dugsiyada iyo xafiisyada gobollada yaal, taasoo adkaysay hubinta shahaadooyinka, qorshaynta meelaynta, iyo ogaanshaha yaraanta maaddo iyo gobol kasta.',
    },
    solution: {
      en: 'A web portal where teachers register once with their details, region, subjects and qualifications, a public directory of registered teachers, and an admin area to add and manage teachers and subjects, search the workforce and export reports.',
      so: 'Portal web ah oo macallimiintu hal mar iska diiwaangeliyaan xogtooda, gobolka, maaddooyinka iyo shahaadooyinka; liis dadweyne oo macallimiinta diiwaangashan; iyo qayb maamul oo lagu daro laguna maareeyo macallimiinta iyo maaddooyinka, lagu raadiyo shaqaalaha, warbixinnona laga soo saaro.',
    },
    outcome: {
      en: 'A live public portal with registration, a teacher directory, admin management and reporting: totals, male and female teachers, university-qualified teachers and qualification rate, exported to PDF.',
      so: 'Portal dadweyne oo live ah oo leh diiwaangelin, liis macallimiin, maamul iyo warbixinno: wadarta, macallimiinta lab iyo dheddig, kuwa jaamacadda ka qalin-jabiyey iyo heerka aqoonta, oo PDF loo dhoofiyo.',
    },
    highlights: [
      { value: '3', label: { en: 'Access roles', so: 'Doorar' } },
      { value: '3', label: { en: 'Report types', so: 'Noocyo warbixin' } },
      { value: 'PDF', label: { en: 'Report export', so: 'Dhoofinta warbixinta' } },
    ],
    lanes: { user: 'Teacher', app: 'PTMS portal (React)', db: 'Browser storage', admin: 'Ministry admin' },
    workflow: [
      {
        title: { en: 'Teacher registers', so: 'Macallinku wuu is-diiwaangeliyaa' },
        desc: {
          en: 'Full name, gender, phone (+252), email, education level, region, subject, years of experience, work history and qualification.',
          so: 'Magaca, jinsiga, taleefanka (+252), email-ka, heerka waxbarashada, gobolka, maaddada, sannadaha khibradda, taariikhda shaqada iyo shahaadada.',
        },
        from: 'user',
        to: 'app',
        request: "Register form · zod schema · region: 'Nugaal', subject: 'Mathematics', experience: 5",
        response: '✓ Valid · record created',
      },
      {
        title: { en: 'Record is saved', so: 'Diiwaanka waa la kaydiyaa' },
        desc: {
          en: 'The teacher record is added to the registry and shows up in the directory.',
          so: 'Diiwaanka macallinka waxaa lagu daraa liiska, wuxuuna ka muuqdaa directory-ga.',
        },
        from: 'app',
        to: 'db',
        request: 'localStorage.setItem("teachers", JSON.stringify(teachers))',
        response: 'Teachers page · new profile listed',
      },
      {
        title: { en: 'Admin signs in', so: 'Maamulaha ayaa soo gala' },
        desc: {
          en: 'Admins reach the dashboard through a separate login with “remember me”.',
          so: 'Maamulayaashu waxay dashboard-ka ku galaan login gooni ah oo leh “i xusuuso”.',
        },
        from: 'admin',
        to: 'app',
        request: 'AdminLogin → /admin/dashboard',
        response: 'Overview: teachers, subjects, uptime, data security',
      },
      {
        title: { en: 'Manage & search', so: 'Maamul & raadi' },
        desc: {
          en: 'Add and edit teachers and subjects, and search teachers by name, subject or email.',
          so: 'Ku dar oo wax ka beddel macallimiinta iyo maaddooyinka, oo ku raadi macallimiinta magac, maaddo ama email.',
        },
        from: 'admin',
        to: 'db',
        request: "teachers.filter(t => t.fullName.toLowerCase().includes('amina') && t.subject.includes('Physics'))",
        response: 'Filtered teacher list · edit / delete',
      },
      {
        title: { en: 'Generate reports', so: 'Soo saar warbixinno' },
        desc: {
          en: 'Teachers, Subjects or Statistics reports for a date range, exported to PDF.',
          so: 'Warbixinno Macallimiin, Maaddooyin ama Tirakoob oo muddo la doortay ah, PDF loo dhoofiyo.',
        },
        from: 'db',
        to: 'admin',
        request: "Reports · type: 'Statistics' · from 2026-01-01 to 2026-06-30 · jsPDF",
        response: 'Total teachers · male / female · university qualified · qualification rate',
      },
    ],
    features: [
      { en: 'Teacher self-registration', so: 'Is-diiwaangelinta macallinka' },
      { en: 'Public teacher directory', so: 'Liiska dadweynaha ee macallimiinta' },
      { en: 'Admin dashboard', so: 'Dashboard maamul' },
      { en: 'Add & manage teachers and subjects', so: 'Ku dar & maamul macallimiin iyo maaddooyin' },
      { en: 'Search by name, subject and email', so: 'Ku raadi magac, maaddo iyo email' },
      { en: 'Teachers, Subjects & Statistics reports', so: 'Warbixinno Macallimiin, Maaddooyin & Tirakoob' },
      { en: 'PDF export', so: 'Dhoofinta PDF' },
      { en: 'Somali & English content', so: 'Qoraal Soomaali & Ingiriisi' },
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'React Hook Form', 'Zod', 'TanStack Query', 'Recharts', 'jsPDF', 'localStorage', 'Netlify'],
    gallery: [
      { src: '/projects/ptms/portal.jpg', caption: { en: 'The live PTMS public portal', so: 'Portal-ka dadweynaha ee PTMS' } },
      { src: '/projects/ptms/office.jpg', caption: { en: 'Education officers working with teacher records', so: 'Saraakiisha waxbarashada oo ka shaqaynaya diiwaannada' } },
    ],
    link: { href: 'https://puntlandteachermanegementsystem.netlify.app', label: 'Live portal' },
  },

  'somali-quizlet': {
    category: { en: 'EdTech · Quiz Platform', so: 'EdTech · Madal Imtixaan' },
    status: { en: 'Web platform', so: 'Madal web' },
    role: { en: 'Full-stack developer', so: 'Full-stack developer' },
    problem: {
      en: 'Students preparing for Form 4 national exams and early university courses had little practice material in Somali, and no way to see which subjects they were weak in.',
      so: 'Ardayda u diyaargaroobaysa imtixaannada qaranka ee Fasalka 4aad iyo koorsooyinka hore ee jaamacadda waxay haysteen agab yar oo Soomaali ah oo ay ku tababartaan, mana jirin hab ay ku ogaadaan maaddooyinka ay ku liitaan.',
    },
    solution: {
      en: 'A gamified quiz platform with question banks for Secondary (Form 1–4) and University faculties (Business, Medicine, Law, Engineering, Education). Each question is timed, scored with points, and every attempt updates the student’s dashboard and the leaderboard.',
      so: 'Madal imtixaan oo ciyaar u eg oo leh bangiyo su’aalo Dugsiga Sare (Fasalka 1–4) iyo kulliyadaha Jaamacadda (Ganacsi, Caafimaad, Sharci, Injineernimo, Waxbarasho). Su’aal kastaa waqti ayay leedahay, dhibco ayaa lagu helaa, isku-day kastana wuxuu cusboonaysiiyaa dashboard-ka ardayga iyo liiska tartanka.',
    },
    outcome: {
      en: 'Students sign up for their class level, practise timed quizzes, save favourite questions and track points and subject performance; admins manage the question bank with role-based access.',
      so: 'Ardaydu waxay isku diiwaangeliyaan heerka fasalkooda, waxay ku tababartaan imtixaanno waqti leh, kaydiyaan su’aalaha ay jecel yihiin, oo la socdaan dhibcahooda iyo waxqabadka maaddo kasta; maamulayaashuna waxay maareeyaan bangiga su’aalaha iyagoo leh oggolaansho door ku salaysan.',
    },
    highlights: [
      { value: 'Form 1–4', label: { en: 'Plus university', so: 'Iyo jaamacad' } },
      { value: '30 s', label: { en: 'Per question', so: 'Su’aal kasta' } },
      { value: '5', label: { en: 'Faculties', so: 'Kulliyado' } },
    ],
    lanes: { user: 'Student', app: 'Quiz app (React)', api: 'Supabase Auth', db: 'Postgres', admin: 'Admin' },
    workflow: [
      {
        title: { en: 'Student signs up', so: 'Ardaygu wuu is-diiwaangeliyaa' },
        desc: {
          en: 'Account and profile with class level, so only the right subjects unlock.',
          so: 'Akoon iyo profile leh heerka fasalka, si maaddooyinka saxda ah oo keliya loo furo.',
        },
        from: 'user',
        to: 'api',
        request: "supabase.auth.signUp({ email, password, options: { data: { class_level: 'Form 4' } } })",
        response: 'session · profiles row (points: 0)',
      },
      {
        title: { en: 'Picks a subject', so: 'Wuxuu doortaa maaddo' },
        desc: {
          en: 'Secondary or University; subjects outside the student’s level show as locked.',
          so: 'Dugsi Sare ama Jaamacad; maaddooyinka ka baxsan heerka ardayga waxay u muuqdaan kuwo xiran.',
        },
        from: 'app',
        to: 'db',
        request: "from('questions').select('id, question_text, options, points, difficulty').eq('education_type', 'secondary').eq('level', 'Form 4')",
        response: 'question set · “Locked – not your class level” for others',
      },
      {
        title: { en: 'Takes a timed quiz', so: 'Wuxuu galaa imtixaan waqti leh' },
        desc: {
          en: 'A 30-second countdown per question with instant right/wrong feedback.',
          so: '30 ilbiriqsi su’aal kasta, oo leh jawaab degdeg ah oo sax/khalad ah.',
        },
        from: 'user',
        to: 'app',
        request: 'setTimeLeft(30) · answer → points += q.points || 10',
        response: 'Correct ✓ +10 · next question',
      },
      {
        title: { en: 'Results are saved', so: 'Natiijada waa la kaydiyaa' },
        desc: {
          en: 'The attempt, subject performance and total points are written to Postgres.',
          so: 'Isku-dayga, waxqabadka maaddada iyo wadarta dhibcaha waxaa lagu qoraa Postgres.',
        },
        from: 'app',
        to: 'db',
        request: "insert quiz_attempts · upsert subject_performance · update profiles set points",
        response: 'Dashboard: total points, history, weak subjects',
      },
      {
        title: { en: 'Leaderboard', so: 'Liiska tartanka' },
        desc: {
          en: 'Students are ranked by points to keep practice going.',
          so: 'Ardayda waxaa lagu kala horreysiiyaa dhibcaha si tababarku u sii socdo.',
        },
        from: 'db',
        to: 'user',
        request: "from('profiles').select('full_name, avatar_url, points').order('points', { ascending: false })",
        response: '#1 … #50 · your rank highlighted',
      },
      {
        title: { en: 'Admin manages questions', so: 'Maamuluhu wuxuu maareeyaa su’aalaha' },
        desc: {
          en: 'Only accounts with the admin role can add or edit questions.',
          so: 'Akoonnada leh doorka admin oo keliya ayaa ku dari kara ama wax ka beddeli kara su’aalaha.',
        },
        from: 'admin',
        to: 'db',
        request: "user_roles.role = 'admin' → insert into questions (subject, level, question, options, answer)",
        response: '✓ Question added · non-admins → Access denied',
      },
    ],
    features: [
      { en: 'Secondary (Form 1–4) & University tracks', so: 'Dugsi Sare (Fasalka 1–4) & Jaamacad' },
      { en: '30-second timed questions', so: 'Su’aalo 30 ilbiriqsi ah' },
      { en: 'Points & leaderboard', so: 'Dhibco & liiska tartanka' },
      { en: 'Student dashboard & subject performance', so: 'Dashboard arday & waxqabadka maaddooyinka' },
      { en: 'Favourite questions', so: 'Su’aalaha la jecel yahay' },
      { en: 'Profile avatars (Supabase Storage)', so: 'Sawirka profile-ka (Supabase Storage)' },
      { en: 'Admin dashboard & role-based access', so: 'Dashboard maamul & oggolaansho door ku salaysan' },
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase Auth', 'PostgreSQL', 'Supabase Storage', 'TanStack Query', 'Recharts', 'Zod'],
    gallery: [{ src: '/projects/quizlet/class.jpg', caption: { en: 'Students practise exam questions together', so: 'Arday ku tababaranaya su’aalaha imtixaanka' } }],
  },

  hoyihel: {
    category: { en: 'PropTech · Cross-platform App', so: 'PropTech · App Cross-platform' },
    status: { en: 'Android · iOS · Web · Windows', so: 'Android · iOS · Web · Windows' },
    role: { en: 'Lead mobile developer (Flutter)', so: 'Hoggaamiyaha horumarinta moobaylka (Flutter)' },
    problem: {
      en: 'Property in Somalia is marketed through word of mouth, brokers’ phone lists and unstructured social posts. Listings rarely state price, size or exact location, and scams and duplicate posts are common.',
      so: 'Guryaha Soomaaliya waxaa lagu suuq-geeyaa afka dadka, liisaska taleefannada dillaaliinta iyo boostooyin aan habaysnayn. Liisasku inta badan ma sheegaan qiimaha, cabbirka ama goobta saxda ah, khiyaanada iyo boostooyinka soo noqnoqdana waa badan yihiin.',
    },
    solution: {
      en: 'A Flutter marketplace for tenants, buyers, agents and companies: a 7-step listing flow with at least three photos, search by city → district → village with price, room and amenity filters, in-app chat, apartment and hotel booking, mobile-money payments and role dashboards. Supabase with Row-Level Security on every table holds the data.',
      so: 'Suuq Flutter ah oo loogu talagalay kireystayaasha, iibsadayaasha, wakiillada iyo shirkadaha: liis 7 tallaabo ah oo leh ugu yaraan saddex sawir, raadin magaalo → degmo → tuulo oo leh shaandheyn qiime, qolal iyo adeegyo, wada-sheekaysi app-ka gudihiisa ah, ballansasho abaartamiyo iyo hoteel, lacag-bixin moobayl, iyo dashboard door kasta leh. Xogta waxaa haya Supabase oo leh Row-Level Security miis kasta.',
    },
    outcome: {
      en: 'One app on Android, iOS, Web and Windows with 4 roles, 6 property types and Zaad, eDahab and Sahal payments, in Somali, English and Arabic, plus email verification, biometric sign-in, suspicious-login detection and an audit log.',
      so: 'Hal app oo ku shaqeeya Android, iOS, Web iyo Windows, oo leh 4 door, 6 nooc oo guryo ah iyo lacag-bixin Zaad, eDahab iyo Sahal, Soomaali, Ingiriisi iyo Carabi, iyo xaqiijin email, gelitaan biometric ah, ogaanshaha gelitaannada shakiga leh iyo diiwaan hubin.',
    },
    highlights: [
      { value: '4', label: { en: 'User roles', so: 'Doorar' } },
      { value: '6', label: { en: 'Property types', so: 'Noocyo guryo' } },
      { value: '7-step', label: { en: 'Listing flow', so: 'Socodka liiska' } },
      { value: '3', label: { en: 'Languages', so: 'Luqadood' } },
    ],
    lanes: { user: 'Tenant / buyer', app: 'HoyiHel app (Flutter)', api: 'Supabase Auth', db: 'Postgres + RLS', admin: 'Agent / owner', external: 'Zaad · eDahab · Sahal' },
    workflow: [
      {
        title: { en: 'Sign in & pick a role', so: 'Gal & dooro door' },
        desc: {
          en: 'Email and password, magic link or biometrics, then User, Agent or Company. Guests can browse first.',
          so: 'Email iyo password, magic link ama biometric, kadibna User, Agent ama Company. Martidu marka hore way daalacan karaan.',
        },
        from: 'user',
        to: 'api',
        request: "supabase.auth.signInWithPassword({ email, password })",
        response: "session · profiles.role = 'agent' | 'company' | 'user'",
        screen: '/projects/hoyihel/roles.jpg',
      },
      {
        title: { en: 'Discover listings', so: 'Hel guryaha' },
        desc: {
          en: 'The home feed shows featured, nearby and recent properties from the properties table.',
          so: 'Bogga hore wuxuu muujiyaa guryaha la doortay, kuwa dhow iyo kuwa cusub ee miiska properties.',
        },
        from: 'app',
        to: 'db',
        request: "properties.select().eq('city', 'Garowe').eq('status', 'active').order('created_at')",
        response: 'Featured carousel · trending categories · latest properties',
        screen: '/projects/hoyihel/home.jpg',
      },
      {
        title: { en: 'Filter & map', so: 'Shaandhee & khariidad' },
        desc: {
          en: 'Price range, rooms, bathrooms and amenities, then see the results on the map.',
          so: 'Qiimaha, qolalka, musqulaha iyo adeegyada, kadibna natiijada ka eeg khariidadda.',
        },
        from: 'user',
        to: 'app',
        request: "filters { type: 'apartment', price: 200–500, rooms: 2+, amenities: ['parking'] }",
        response: 'Matching listings · map pins by district',
        screen: '/projects/hoyihel/filters.jpg',
      },
      {
        title: { en: 'Book a stay or viewing', so: 'Ballanso joogitaan ama booqasho' },
        desc: {
          en: 'The booking is created as pending; RLS lets users create bookings only for themselves.',
          so: 'Ballanta waxaa la abuuraa iyadoo sugaysa; RLS-ku wuxuu u oggolaadaa isticmaalaha inuu ballan u sameeyo naftiisa oo keliya.',
        },
        from: 'app',
        to: 'db',
        request: "insert into bookings (property_id, check_in, check_out, guests, status) values (…, 'pending')",
        response: 'RLS ✓ user_id = auth.uid() · agent notified',
      },
      {
        title: { en: 'Agent confirms', so: 'Wakiilku wuu xaqiijiyaa' },
        desc: {
          en: 'The agent or owner confirms from their dashboard and the tenant gets a notification.',
          so: 'Wakiilka ama milkiiluhu wuxuu ka xaqiijiyaa dashboard-kiisa, kireystuhuna wuxuu helaa ogeysiis.',
        },
        from: 'admin',
        to: 'db',
        request: "update bookings set status = 'confirmed' where id = $1",
        response: 'notifications → tenant: “Booking confirmed”',
      },
      {
        title: { en: 'Pay with mobile money', so: 'Ku bixi lacag moobayl' },
        desc: {
          en: 'Payment uses the wallets people already have; the result is recorded against the booking.',
          so: 'Lacag-bixintu waxay adeegsataa boorsooyinka dadku horay u haystaan; natiijadana waxaa lagu diiwaangeliyaa ballanta.',
        },
        from: 'user',
        to: 'external',
        request: 'Pay $350 · Zaad / eDahab / Sahal',
        response: "payments row · status = 'paid'",
      },
    ],
    features: [
      { en: '7-step listing wizard with photos', so: 'Liis 7 tallaabo ah oo sawirro leh' },
      { en: 'City → district → village search & filters', so: 'Raadin magaalo → degmo → tuulo & shaandheyn' },
      { en: 'Map view & mortgage calculator', so: 'Khariidad & xisaabiye amaah guri' },
      { en: 'Real-time chat with property sharing', so: 'Wada-sheekaysi toos ah & wadaagid guri' },
      { en: 'Apartment & hotel booking', so: 'Ballansasho abaartamiyo & hoteel' },
      { en: 'Role dashboards & subscription plans', so: 'Dashboard door & qorshayaal rukummo' },
      { en: 'Verified badges, reviews & scam reports', so: 'Calaamad hubin, faallooyin & warbixin khiyaano' },
      { en: 'Biometric sign-in, audit log & RLS', so: 'Gelitaan biometric, diiwaan hubin & RLS' },
    ],
    tech: ['Flutter 3', 'Dart', 'Riverpod', 'go_router', 'Supabase', 'PostgreSQL + RLS', 'Hive', 'Google Maps', 'Geolocator', 'Clean Architecture'],
    gallery: [
      { src: '/projects/hoyihel/home.jpg', caption: { en: 'Home feed', so: 'Bogga hore' }, tall: true },
      { src: '/projects/hoyihel/categories-map.jpg', caption: { en: 'Categories & map', so: 'Qaybaha & khariidadda' }, tall: true },
      { src: '/projects/hoyihel/filters.jpg', caption: { en: 'Filters', so: 'Shaandheynta' }, tall: true },
      { src: '/projects/hoyihel/plans.jpg', caption: { en: 'Subscription plans', so: 'Qorshayaasha rukummada' }, tall: true },
    ],
  },

  'fh-glow': {
    category: { en: 'E-commerce · Mobile App', so: 'Ganacsi Online · App Moobayl' },
    status: { en: 'Team project · in development', so: 'Mashruuc koox · horumarin socota' },
    role: { en: 'Software Development Intern, T Hub Innovation Center', so: 'Tababbarte Horumarinta Software, T Hub Innovation Center' },
    problem: {
      en: 'FH Glow sells skincare (cleansers, serums, toners, peeling) through its shop and POS, but customers had no app to browse products, order and pay from their phone, or track deliveries.',
      so: 'FH Glow waxay ku iibisaa alaabta daryeelka maqaarka (nadiifiyeyaal, serum, toner, peeling) dukaankeeda iyo POS-ka, laakiin macaamiishu ma haysan app ay ka daalacdaan alaabta, kaga dalbadaan oo kaga bixiyaan taleefankooda, ama kula socdaan gaarsiinta.',
    },
    solution: {
      en: 'A Flutter customer app with five tabs (Home, Shop, Cart, Orders, Profile) backed by a Laravel mobile API on the same database as the SalesPro POS. The cart lives on the device, while the server re-prices and checks stock before every order.',
      so: 'App macmiil oo Flutter ah oo leh shan tab (Home, Shop, Cart, Orders, Profile), oo ku tiirsan Laravel mobile API kana shaqeeya isla database-ka POS-ka SalesPro. Gaariga wuxuu ku jiraa taleefanka, server-kuna wuxuu dib u xisaabiyaa qiimaha oo hubiyaa kaydka ka hor dalab kasta.',
    },
    outcome: {
      en: 'The full flow works end to end: browse, search and filter, wishlist, cart with coupons, checkout with address and payment (card, PayPal, M-Pesa or Waafi), order placement, live order tracking, notifications and Refer & Earn.',
      so: 'Socodka oo dhan wuu shaqeeyaa: daalacasho, raadin iyo shaandheyn, wishlist, gaari leh koobon, checkout leh cinwaan iyo lacag-bixin (kaar, PayPal, M-Pesa ama Waafi), dalabid, la-socodka dalabka, ogeysiisyo iyo Refer & Earn.',
    },
    highlights: [
      { value: '5', label: { en: 'App tabs', so: 'Tab-yada app-ka' } },
      { value: '4', label: { en: 'Payment methods', so: 'Hababka lacag-bixinta' } },
      { value: '15', label: { en: 'Designed screens', so: 'Shaashado la naqshadeeyey' } },
      { value: '$50', label: { en: 'Free shipping from', so: 'Gaarsiin bilaash laga bilaabo' } },
    ],
    lanes: { user: 'Customer', app: 'FH Glow app (Flutter)', api: 'Laravel mobile API', db: 'SalesPro database', external: 'M-Pesa · Waafi · PayPal · Card' },
    workflow: [
      {
        title: { en: 'Sign in', so: 'Gal' },
        desc: {
          en: 'Email and password or Google; the API returns a Sanctum bearer token kept in secure storage.',
          so: 'Email iyo password ama Google; API-gu wuxuu soo celiyaa Sanctum bearer token oo lagu kaydiyo kayd ammaan ah.',
        },
        from: 'user',
        to: 'api',
        request: 'POST /api/mobile/v1/auth/login { email, password }',
        response: '{ success: true, data: { token, user } }',
      },
      {
        title: { en: 'Browse & search', so: 'Daalaco & raadi' },
        desc: {
          en: 'Home banners, categories (Face, Serum, Toner, Peeling) and best sellers; Shop adds search, sort and brand filters.',
          so: 'Banner-ada bogga hore, qaybaha (Face, Serum, Toner, Peeling) iyo kuwa ugu iibsiga badan; Shop-ka wuxuu ku daraa raadin, kala-horreyn iyo shaandheyn summad.',
        },
        from: 'app',
        to: 'api',
        request: 'GET /catalog/products?category=serum&sort=price_asc&page=1',
        response: 'products [ { name, volume, price, compare_at, badge } ] · next_page',
        screen: '/projects/fhglow/home.jpg',
      },
      {
        title: { en: 'Product to cart', so: 'Alaab ilaa gaariga' },
        desc: {
          en: 'Details, ingredients and reviews; the cart stays on the device and the server re-prices it.',
          so: 'Faahfaahin, waxyaabaha ku jira iyo faallooyin; gaarigu taleefanka ayuu ku jiraa, server-kuna dib ayuu u xisaabiyaa.',
        },
        from: 'app',
        to: 'api',
        request: "POST /cart/validate · POST /cart/apply-coupon { code: 'GLOW10' }",
        response: 'subtotal · shipping $5 (free over $50) · discount · stock ✓',
        screen: '/projects/fhglow/product.jpg',
      },
      {
        title: { en: 'Checkout', so: 'Checkout' },
        desc: {
          en: 'Address, then payment method, then review. A client order token makes a double tap place only one order.',
          so: 'Cinwaanka, kadib habka lacag-bixinta, kadib dib-u-eegis. Token dalab ayaa hubiya in laba-taabasho ay sameyso hal dalab oo keliya.',
        },
        from: 'app',
        to: 'db',
        request: "POST /orders { client_order_token, address_id, payment_method: 'mpesa' }",
        response: 'sale created · order #FHG416331 · status: placed',
        screen: '/projects/fhglow/payment.jpg',
      },
      {
        title: { en: 'Pay on the phone', so: 'Ku bixi taleefanka' },
        desc: {
          en: 'M-Pesa or Waafi sends a prompt to the customer’s phone while the app waits and polls for the result.',
          so: 'M-Pesa ama Waafi waxay u diraan codsi taleefanka macmiilka, inta app-ku sugayo oo hubinayo natiijada.',
        },
        from: 'api',
        to: 'external',
        request: 'STK push → “Check your phone” · GET /orders/{id}/payment (poll)',
        response: "payment.status = 'paid'",
      },
      {
        title: { en: 'Track the order', so: 'La soco dalabka' },
        desc: {
          en: 'Order Placed → Processing → Shipped → Out for Delivery → Delivered, with a notification at each step.',
          so: 'La Dalbaday → La Diyaarinayaa → La Diray → Waddada → La Gaarsiiyey, iyadoo ogeysiis la dirayo tallaabo kasta.',
        },
        from: 'db',
        to: 'user',
        request: 'GET /orders/{id} · GET /notifications',
        response: 'Tracking TRKM0PXBBJE · “Order Shipped”',
        screen: '/projects/fhglow/tracking.jpg',
      },
    ],
    features: [
      { en: 'Five-tab shell: Home, Shop, Cart, Orders, Profile', so: 'Shan tab: Home, Shop, Cart, Orders, Profile' },
      { en: 'Search, categories, sort & brand filter', so: 'Raadin, qaybo, kala-horreyn & shaandheyn summad' },
      { en: 'Product details, ingredients & reviews', so: 'Faahfaahinta alaabta, waxa ku jira & faallooyin' },
      { en: 'Cart with coupons & free-shipping rule', so: 'Gaari leh koobon & gaarsiin bilaash ah' },
      { en: 'Card, PayPal, M-Pesa & Waafi payments', so: 'Lacag-bixin kaar, PayPal, M-Pesa & Waafi' },
      { en: 'Order tracking & notifications', so: 'La-socodka dalabka & ogeysiisyo' },
      { en: 'Wishlist & saved addresses', so: 'Wishlist & cinwaanno la kaydiyey' },
      { en: 'Refer & Earn ($7 reward, 10% off for friends)', so: 'Refer & Earn ($7 abaalmarin, 10% dhimis saaxiibka)' },
    ],
    tech: ['Flutter', 'Dart', 'Riverpod', 'Dio', 'Laravel', 'Sanctum', 'Flutter Secure Storage', 'Google Sign-In', 'Deep links (app_links)', 'REST API'],
    gallery: [
      { src: '/projects/fhglow/home.jpg', caption: { en: 'Home', so: 'Bogga hore' }, tall: true },
      { src: '/projects/fhglow/product.jpg', caption: { en: 'Product detail', so: 'Faahfaahinta alaabta' }, tall: true },
      { src: '/projects/fhglow/payment.jpg', caption: { en: 'Checkout · payment', so: 'Checkout · lacag-bixin' }, tall: true },
      { src: '/projects/fhglow/tracking.jpg', caption: { en: 'Order tracking', so: 'La-socodka dalabka' }, tall: true },
      { src: '/projects/fhglow/refer.jpg', caption: { en: 'Refer & Earn', so: 'Refer & Earn' }, tall: true },
    ],
  },

  dalabplus: {
    category: { en: 'Restaurant Tech', so: 'Tignoolajiyada Maqaayadaha' },
    status: { en: 'Digital menu system', so: 'Nidaam menu dijitaal ah' },
    role: { en: 'Full-stack developer & UI design', so: 'Full-stack developer & naqshadda UI' },
    problem: {
      en: 'Printed menus are expensive to update, ordering depends on waiter availability at peak hours, and owners have little data on which dishes perform best.',
      so: 'Menu-yada daabacan way qaali tahay in la cusboonaysiiyo, dalabku wuxuu ku xiran yahay helitaanka adeegaha xilliyada mashquulka, milkiilayaashuna xog yar ayay ka haystaan cuntooyinka ugu fiican.',
    },
    solution: {
      en: 'Each table has a unique QR code tied to the order. Orders flow to a kitchen display with clear status stages, while the owner dashboard reports sales by item, hour and table, and a loyalty program rewards returning guests.',
      so: 'Miis kastaa wuxuu leeyahay QR code gaar ah oo ku xiran dalabka. Dalabaadku waxay u socdaan shaashadda jikada iyagoo leh heerar cad, dashboard-ka milkiiluhuna wuxuu sheegaa iibka cunto, saacad iyo miis kasta, barnaamij loyalty ahna wuxuu abaalmariyaa martida soo noqota.',
    },
    outcome: {
      en: 'Guests order from the table without installing an app, the kitchen tracks every ticket from new to served, and menus update in seconds in Somali, English and Arabic.',
      so: 'Martidu waxay ka dalbadaan miiska iyagoo aan app rakibin, jikaduna waxay la socotaa tigidh kasta laga bilaabo cusub ilaa la keenay, menu-yaduna ilbiriqsiyo ayay ku cusboonaadaan Soomaali, Ingiriisi iyo Carabi.',
    },
    highlights: [
      { value: 'QR', label: { en: 'Table ordering', so: 'Dalabka miiska' } },
      { value: 'Live', label: { en: 'Kitchen status', so: 'Xaaladda jikada' } },
      { value: '3', label: { en: 'Languages', so: 'Luqadood' } },
    ],
    lanes: { user: 'Guest', app: 'Menu PWA', db: 'Firebase', admin: 'Kitchen & owner' },
    workflow: [
      {
        title: { en: 'Scan the table QR', so: 'Iskaan QR-ka miiska' },
        desc: { en: 'The QR code opens the menu already tied to that table.', so: 'QR-ku wuxuu furaa menu-ga oo horay ugu xiran miiskaas.' },
        from: 'user',
        to: 'app',
        request: 'GET /menu?table=12',
        response: 'Menu · Breakfast · Lunch · Dinner · Drinks',
        screen: '/projects/gallery/dalabplus/qr-menu.png',
      },
      {
        title: { en: 'Place the order', so: 'Dalbo' },
        desc: { en: 'Items, notes and the table number are sent in one order.', so: 'Cuntooyinka, qoraallada iyo lambarka miiska hal dalab ayaa lagu diraa.' },
        from: 'app',
        to: 'db',
        request: "orders.add({ table: 12, items: [...], status: 'new' })",
        response: 'order id · total with service fee',
      },
      {
        title: { en: 'Kitchen display', so: 'Shaashadda jikada' },
        desc: { en: 'Tickets move from new to preparing to served in real time.', so: 'Tigidhadu waxay u guuraan cusub → la diyaarinayaa → la keenay si toos ah.' },
        from: 'db',
        to: 'admin',
        request: "onSnapshot(orders where status != 'served')",
        response: 'Ticket #128 · Table 12 · preparing',
      },
      {
        title: { en: 'Owner analytics', so: 'Xogta milkiilaha' },
        desc: { en: 'Revenue, total orders, active tables, loyalty sign-ups and best sellers.', so: 'Dakhliga, wadarta dalabaadka, miisaska firfircoon, loyalty-ga iyo kuwa ugu iibka badan.' },
        from: 'db',
        to: 'admin',
        request: 'Dashboard · this week',
        response: 'Revenue overview · popular items · reports',
        screen: '/projects/gallery/dalabplus/admin-dashboard.png',
      },
    ],
    features: [
      { en: 'QR table ordering, no app install', so: 'Dalab QR miis, app la’aan' },
      { en: 'Kitchen display with live status', so: 'Shaashadda jikada oo leh xaalad toos ah' },
      { en: 'Instant menu updates', so: 'Cusboonaysiin menu degdeg ah' },
      { en: 'Loyalty rewards', so: 'Abaalmarinta loyalty' },
      { en: 'Sales analytics', so: 'Xogta iibka' },
      { en: 'Somali, English & Arabic menus', so: 'Menu Soomaali, Ingiriisi & Carabi' },
    ],
    tech: ['React', 'Firebase', 'Cloud Functions', 'PWA', 'Tailwind CSS'],
    gallery: [
      { src: '/projects/dalabplus/live-menu.jpg', caption: { en: 'The live DalabPlus menu', so: 'Menu-ga DalabPlus ee live-ka ah' } },
      { src: '/projects/gallery/dalabplus/qr-menu.png', caption: { en: 'Guest QR menu & order summary', so: 'QR menu-ga martida & soo koobidda dalabka' } },
      { src: '/projects/gallery/dalabplus/admin-dashboard.png', caption: { en: 'Business admin dashboard', so: 'Dashboard-ka maamulka ganacsiga' } },
    ],
  },
};
