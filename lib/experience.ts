import type { T } from '@/lib/i18n';

export type Job = {
  company: string;
  /** Company logo, background removed. */
  logo?: string;
  title: T;
  /** ISO-ish start/end for <time>; end omitted means "Present". */
  start: string;
  end?: string;
  period: T;
  location?: T;
  type: T;
  summary: T;
  bullets: T[];
  /** Other roles held at the same employer, each with a short description. */
  extraRoles?: Array<{ title: T; desc: T }>;
  tech: string[];
};

export const experience: Job[] = [
  {
    company: 'Mareeg Softwares',
    logo: '/projects/mareeg/icon.png',
    title: { en: 'Co-founder & Lead Software Engineer', so: 'La-aasaase & Injineerka Hoggaamiya Software-ka' },
    start: '2025',
    period: { en: '2025 – Present', so: '2025 – Hadda' },
    location: { en: 'Garowe, Puntland, Somalia', so: 'Garoowe, Puntland, Soomaaliya' },
    type: { en: 'Full-time', so: 'Waqti buuxa' },
    summary: {
      en: 'Co-founded a software company building websites, mobile apps and business systems for organisations in Puntland and beyond, and lead its engineering work.',
      so: 'Waxaan wada-aasaasnay shirkad software oo u dhisa website-yo, apps moobayl iyo nidaamyo ganacsi hay’adaha Puntland iyo meelo kale, waxaanan hoggaamiyaa shaqada injineerinka.',
    },
    bullets: [
      {
        en: 'Lead software development and digital product engineering from requirements and architecture through release and support.',
        so: 'Hoggaamiya horumarinta software-ka iyo injineerinka alaabta dijitaalka ah, laga bilaabo shuruudaha iyo qaab-dhismeedka ilaa daabacaadda iyo taageerada.',
      },
      {
        en: 'Develop full-stack web applications with React, TypeScript and Node.js, and cross-platform mobile apps with Flutter and Supabase.',
        so: 'Dhisa codsiyo web full-stack ah oo React, TypeScript iyo Node.js ah, iyo apps moobayl cross-platform ah oo Flutter iyo Supabase ah.',
      },
      {
        en: 'Delivered products featured in the company portfolio, including HoyiHel (real estate marketplace), Somali Quizlet, PTMS and DalabPlus.',
        so: 'Wuxuu dhammeeyey alaab ku jirta portfolio-ga shirkadda, oo ay ka mid yihiin HoyiHel (suuqa guryaha), Somali Quizlet, PTMS iyo DalabPlus.',
      },
      {
        en: 'Build SaaS, ERP and business management systems that move manual, paper-based processes into digital workflows.',
        so: 'Dhisa nidaamyo SaaS, ERP iyo maamul ganacsi oo hawlaha gacanta iyo warqadaha u beddela socod dijitaal ah.',
      },
      {
        en: 'Own software architecture, REST APIs, database design (PostgreSQL with row-level security) and deployment on Cloudflare.',
        so: 'Mas’uul ka ah qaab-dhismeedka software-ka, REST API-yada, naqshadaynta database-ka (PostgreSQL oo leh row-level security) iyo daabacaadda Cloudflare.',
      },
      {
        en: 'Oversee UI/UX design and technical project delivery, reviewing designs and code with the team to keep releases on schedule.',
        so: 'Kormeera naqshadda UI/UX iyo gaarsiinta mashaariicda farsamada, isagoo kooxda la eegaya naqshadaha iyo koodka si daabacaaddu waqtigeeda ugu dhacdo.',
      },
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Python', 'Flutter', 'Supabase', 'SQL', 'Git', 'Cloudflare'],
  },
  {
    company: 'Independent Software Development',
    title: { en: 'Freelance Full-Stack Developer', so: 'Full-Stack Developer Madax-bannaan' },
    start: '2022',
    period: { en: '2022 – Present', so: '2022 – Hadda' },
    location: { en: 'Remote', so: 'Fog (Remote)' },
    type: { en: 'Freelance', so: 'Madax-bannaan' },
    summary: {
      en: 'Build websites, web applications and mobile apps for small businesses, organisations and individuals, working directly with each client from brief to launch.',
      so: 'Waxaan u dhisaa website-yo, codsiyo web ah iyo apps moobayl ganacsiyada yaryar, hay’adaha iyo shakhsiyaadka, anigoo si toos ah ula shaqeeya macmiil kasta laga bilaabo fikradda ilaa daah-furka.',
    },
    bullets: [
      {
        en: 'Develop websites, web applications and mobile apps tailored to each client’s goals and budget.',
        so: 'Dhisa website-yo, codsiyo web ah iyo apps moobayl oo ku habboon yoolka iyo miisaaniyadda macmiil kasta.',
      },
      {
        en: 'Build responsive interfaces with HTML, CSS, JavaScript and React that stay fast on low-cost phones and slow connections.',
        so: 'Dhisa interface-yo responsive ah oo HTML, CSS, JavaScript iyo React ah oo xawli ku shaqeeya xitaa taleefannada jaban iyo internet-ka gaabiska ah.',
      },
      {
        en: 'Develop backend systems with Node.js and Python, using Firebase or Supabase for databases, authentication and file storage.',
        so: 'Dhisa nidaamyo backend ah oo Node.js iyo Python ah, isagoo adeegsanaya Firebase ama Supabase database-ka, xaqiijinta iyo kaydinta faylasha.',
      },
      {
        en: 'Integrate third-party APIs, databases and authentication, then set up hosting, domains and deployment.',
        so: 'Isku xira API-yada dibadda, database-yada iyo xaqiijinta, kadibna diyaariya hosting, domain iyo daabacaad.',
      },
      {
        en: 'Deliver customised digital solutions and support clients with updates and maintenance after launch.',
        so: 'Gaarsiiya xalal dijitaal ah oo gaar ah, macaamiishana ku taageera cusboonaysiin iyo dayactir daah-furka kadib.',
      },
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python', 'Flutter', 'Firebase', 'Supabase'],
  },
  {
    company: 'Daawad Enterprise',
    logo: '/experience/daawad.png',
    title: { en: 'Data Support', so: 'Taageerada Xogta' },
    start: '2025-04',
    end: '2026-01',
    period: { en: 'April 2025 – January 2026', so: 'Abriil 2025 – Janaayo 2026' },
    type: { en: 'Full-time', so: 'Waqti buuxa' },
    summary: {
      en: 'Supported daily operations and kept the business’s records and reports accurate and up to date.',
      so: 'Waxaan taageeray hawlaha maalinlaha ah, waxaanan hubiyey in diiwaannada iyo warbixinnada ganacsigu sax yihiin oo cusub yihiin.',
    },
    bullets: [
      {
        en: 'Supported daily business operations and coordination between staff and customers.',
        so: 'Taageeray hawlaha ganacsiga maalinlaha ah iyo isku-xirka shaqaalaha iyo macaamiisha.',
      },
      {
        en: 'Maintained business records and digital information, keeping files organised, accurate and easy to retrieve.',
        so: 'Dayactiray diiwaannada ganacsiga iyo xogta dijitaalka ah, isagoo faylasha ka dhigay kuwo habaysan, sax ah oo si fudud loo helo.',
      },
      {
        en: 'Assisted with data processing and prepared regular reports for management.',
        so: 'Ka caawiyey habaynta xogta, una diyaariyey warbixinno joogto ah maamulka.',
      },
      {
        en: 'Supported customer relations and operational activities by handling enquiries and following up on requests.',
        so: 'Taageeray xiriirka macaamiisha iyo hawlaha shaqada isagoo qabtay su’aalaha oo la socday codsiyada.',
      },
    ],
    tech: ['Data entry', 'Records management', 'Reporting', 'Customer service'],
  },
  {
    company: 'Shire General Trading Co.',
    logo: '/experience/shire.png',
    title: { en: 'WFP-Related Programme & Service Support Assistant', so: 'Kaaliyaha Taageerada Barnaamijka & Adeegga (WFP)' },
    start: '2021-02',
    end: '2023-12',
    period: { en: 'February 2021 – December 2023', so: 'Febraayo 2021 – Diseembar 2023' },
    type: { en: 'Full-time', so: 'Waqti buuxa' },
    summary: {
      en: 'Supported service delivery to beneficiaries of WFP-related programmes, with a focus on accurate records, field coordination and reporting.',
      so: 'Waxaan taageeray gaarsiinta adeegga dadka ka faa’iideysta barnaamijyada la xiriira WFP, anigoo diiradda saaray diiwaanno sax ah, isku-dubbaridka goobaha iyo warbixinnada.',
    },
    bullets: [
      {
        en: 'Supported WFP-related beneficiary service delivery in the field.',
        so: 'Taageeray gaarsiinta adeegga dadka ka faa’iideysta barnaamijyada WFP ee goobaha.',
      },
      {
        en: 'Assisted with beneficiary records and information management, keeping data accurate and confidential.',
        so: 'Ka caawiyey diiwaannada dadka ka faa’iideysta iyo maamulka xogta, isagoo xogta ka dhigay mid sax ah oo qarsoodi ah.',
      },
      {
        en: 'Supported field coordination and day-to-day operational activities.',
        so: 'Taageeray isku-dubbaridka goobaha iyo hawlaha shaqada maalinlaha ah.',
      },
      {
        en: 'Maintained service delivery documentation and prepared activity reports.',
        so: 'Dayactiray dukumentiyada gaarsiinta adeegga, una diyaariyey warbixinno hawlaha ah.',
      },
    ],
    extraRoles: [
      {
        title: { en: 'Data Entry Officer', so: 'Sarkaalka Gelinta Xogta' },
        desc: {
          en: 'Entered and verified beneficiary and programme records, cross-checking them against field documents so the data stayed accurate, complete and confidential.',
          so: 'Geliyey oo hubiyey diiwaannada dadka ka faa’iideysta iyo barnaamijka, isagoo la barbardhigay dukumentiyada goobta si xogtu u ahaato mid sax ah, dhammaystiran oo qarsoodi ah.',
        },
      },
      {
        title: { en: 'Sales Officer', so: 'Sarkaalka Iibka' },
        desc: {
          en: 'Supported sales and customer service: answered customer enquiries, recorded sales transactions and helped keep daily sales records and reports up to date.',
          so: 'Taageeray iibka iyo adeegga macaamiisha: ka jawaabay su’aalaha macaamiisha, diiwaangeliyey iibka, kana caawiyey in diiwaannada iyo warbixinnada iibka maalinlaha ahi cusub ahaadaan.',
        },
      },
    ],
    tech: ['Beneficiary data', 'Information management', 'Field coordination', 'Reporting'],
  },
];

export const internships: Job[] = [
  {
    company: 'T Hub Innovation Center',
    logo: '/experience/thub.png',
    title: { en: 'Software Development Intern', so: 'Tababbarte Horumarinta Software' },
    start: '2026-07',
    end: '2026-09',
    period: { en: 'July – September 2026', so: 'Luulyo – Sebtembar 2026' },
    type: { en: 'Internship', so: 'Tababbar' },
    summary: {
      en: 'Worked in a product team on two live projects, focusing on development, API testing and quality assurance.',
      so: 'Waxaan ka shaqeeyey koox alaabeed laba mashruuc oo socda, anigoo diiradda saaray horumarinta, tijaabinta API-yada iyo hubinta tayada.',
    },
    bullets: [
      {
        en: 'Participated in software development and API testing across the team’s projects.',
        so: 'Ka qaybqaatay horumarinta software-ka iyo tijaabinta API-yada mashaariicda kooxda.',
      },
      {
        en: 'Contributed to RESTIFY, a restaurant digital menu system.',
        so: 'Wax ku biiriyey RESTIFY, nidaam menu dijitaal ah oo maqaayadaha loogu talagalay.',
      },
      {
        en: 'Worked on the FH Glow skincare shopping app: a Flutter customer app with a Laravel mobile API.',
        so: 'Ka shaqeeyey app-ka iibka daryeelka maqaarka FH Glow: app macmiil Flutter ah oo leh Laravel mobile API.',
      },
      {
        en: 'Supported software testing and quality assurance, reproducing, reporting and re-checking bugs.',
        so: 'Taageeray tijaabinta software-ka iyo hubinta tayada, isagoo dib u sameeyey, soo sheegay oo dib u hubiyey cilladaha.',
      },
    ],
    tech: ['Flutter', 'Dart', 'Laravel', 'REST APIs', 'API testing', 'QA', 'Git'],
  },
  {
    company: 'CodeAlpha',
    logo: '/experience/codealpha.png',
    title: { en: 'Full-Stack Development Intern', so: 'Tababbarte Horumarinta Full-Stack' },
    start: '2026-06',
    end: '2026-08',
    period: { en: 'June – August 2026', so: 'Juun – Agoosto 2026' },
    location: { en: 'Remote', so: 'Fog (Remote)' },
    type: { en: 'Internship', so: 'Tababbar' },
    summary: {
      en: 'Built a complete e-commerce application end to end as part of a remote full-stack internship.',
      so: 'Waxaan dhisay codsi ganacsi online ah oo dhammaystiran bilow ilaa dhammaad, anigoo ka mid ahaa tababbar full-stack ah oo fog.',
    },
    bullets: [
      {
        en: 'Developed a full-stack e-commerce application.',
        so: 'Dhisay codsi ganacsi online ah oo full-stack ah.',
      },
      {
        en: 'Implemented both frontend and backend functionality.',
        so: 'Fuliyey shaqada frontend-ka iyo backend-ka labadaba.',
      },
      {
        en: 'Built the shopping cart, user authentication and product catalogue features.',
        so: 'Dhisay gaariga iibka, xaqiijinta isticmaalaha iyo liiska alaabta.',
      },
      {
        en: 'Worked with databases and REST APIs to connect the storefront to its data.',
        so: 'Ka shaqeeyey database-yada iyo REST API-yada si dukaanka loogu xiro xogtiisa.',
      },
    ],
    tech: ['JavaScript', 'Node.js', 'Express.js', 'REST APIs', 'SQL'],
  },
];

export type SkillIcon =
  | { kind: 'brand'; id: string }
  | { kind: 'glyph'; id: 'sql' | 'responsive' | 'deploy' | 'saas' | 'erp' | 'crm' | 'api' };

export type SkillGroup = { category: T; skills: Array<{ name: string; icon: SkillIcon }> };

export const expertise: SkillGroup[] = [
  {
    category: { en: 'Frontend', so: 'Frontend' },
    skills: [
      { name: 'React', icon: { kind: 'brand', id: 'react' } },
      { name: 'Next.js', icon: { kind: 'brand', id: 'nextjs' } },
      { name: 'TypeScript', icon: { kind: 'brand', id: 'typescript' } },
      { name: 'JavaScript', icon: { kind: 'brand', id: 'javascript' } },
    ],
  },
  {
    category: { en: 'Backend', so: 'Backend' },
    skills: [
      { name: 'Node.js', icon: { kind: 'brand', id: 'nodejs' } },
      { name: 'Express.js', icon: { kind: 'brand', id: 'express' } },
      { name: 'Python', icon: { kind: 'brand', id: 'python' } },
    ],
  },
  {
    category: { en: 'Mobile', so: 'Moobayl' },
    skills: [
      { name: 'Flutter', icon: { kind: 'brand', id: 'flutter' } },
      { name: 'Dart', icon: { kind: 'brand', id: 'dart' } },
    ],
  },
  {
    category: { en: 'Database', so: 'Database' },
    skills: [
      { name: 'PostgreSQL', icon: { kind: 'brand', id: 'postgresql' } },
      { name: 'SQL', icon: { kind: 'glyph', id: 'sql' } },
      { name: 'Supabase', icon: { kind: 'brand', id: 'supabase' } },
      { name: 'Firebase', icon: { kind: 'brand', id: 'firebase' } },
    ],
  },
  {
    category: { en: 'UI/UX', so: 'UI/UX' },
    skills: [
      { name: 'Figma', icon: { kind: 'brand', id: 'figma' } },
      { name: 'Responsive Design', icon: { kind: 'glyph', id: 'responsive' } },
    ],
  },
  {
    category: { en: 'DevOps', so: 'DevOps' },
    skills: [
      { name: 'Git', icon: { kind: 'brand', id: 'git' } },
      { name: 'GitHub', icon: { kind: 'brand', id: 'github' } },
      { name: 'Cloudflare', icon: { kind: 'brand', id: 'cloudflare' } },
      { name: 'Deployment', icon: { kind: 'glyph', id: 'deploy' } },
    ],
  },
  {
    category: { en: 'Software', so: 'Software' },
    skills: [
      { name: 'SaaS', icon: { kind: 'glyph', id: 'saas' } },
      { name: 'ERP', icon: { kind: 'glyph', id: 'erp' } },
      { name: 'CRM', icon: { kind: 'glyph', id: 'crm' } },
      { name: 'REST APIs', icon: { kind: 'glyph', id: 'api' } },
    ],
  },
];

export type SoftSkill = {
  id: 'problem' | 'communication' | 'leadership' | 'project' | 'critical' | 'adapt' | 'time' | 'client';
  name: T;
  note: T;
};

/** The people skills that matter most in how I work with teams and clients. */
export const softSkills: SoftSkill[] = [
  {
    id: 'problem',
    name: { en: 'Problem Solving', so: 'Xallinta Dhibaatooyinka' },
    note: { en: 'Break unclear problems into steps that can be built and tested.', so: 'Dhibaatooyinka aan caddayn u kala jebi tallaabooyin la dhisi karo oo la tijaabin karo.' },
  },
  {
    id: 'communication',
    name: { en: 'Communication', so: 'Isgaarsiinta' },
    note: { en: 'Explain technical choices clearly in Somali and English.', so: 'Si cad u sharax go’aannada farsamada, Soomaali iyo Ingiriisi.' },
  },
  {
    id: 'leadership',
    name: { en: 'Team Leadership', so: 'Hoggaaminta Kooxda' },
    note: { en: 'Lead developers and designers as co-founder of Mareeg Softwares.', so: 'Hoggaami developers iyo naqshadeeyayaal anigoo ah la-aasaasaha Mareeg Softwares.' },
  },
  {
    id: 'project',
    name: { en: 'Project Management', so: 'Maamulka Mashaariicda' },
    note: { en: 'Plan scope, milestones and releases so projects ship on time.', so: 'Qorshee baaxadda, marxaladaha iyo daabacaadda si mashaariicdu waqtigooda u dhammaadaan.' },
  },
  {
    id: 'critical',
    name: { en: 'Critical Thinking', so: 'Fikirka Qoto-dheer' },
    note: { en: 'Weigh trade-offs in architecture, cost and user experience.', so: 'Miisaam doorashooyinka qaab-dhismeedka, kharashka iyo waayo-aragnimada isticmaalaha.' },
  },
  {
    id: 'adapt',
    name: { en: 'Adaptability', so: 'La-qabsiga' },
    note: { en: 'Pick up new tools fast, from Flutter to Cloudflare Workers.', so: 'Si degdeg ah u baro qalab cusub, laga bilaabo Flutter ilaa Cloudflare Workers.' },
  },
  {
    id: 'time',
    name: { en: 'Time Management', so: 'Maamulka Waqtiga' },
    note: { en: 'Balance client work, company leadership and learning.', so: 'Isku dheelli tir shaqada macaamiisha, hoggaaminta shirkadda iyo waxbarashada.' },
  },
  {
    id: 'client',
    name: { en: 'Client Collaboration', so: 'La-shaqaynta Macaamiisha' },
    note: { en: 'Work directly with clients from first brief to handover.', so: 'Si toos ah ula shaqee macaamiisha laga bilaabo fikradda koowaad ilaa wareejinta.' },
  },
];
