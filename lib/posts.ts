import type { T } from '@/lib/i18n';

export type PostSection = { heading: T; body: T[] };

export type Post = {
  slug: string;
  category: T;
  /** ISO date, shown formatted. */
  date: string;
  readMinutes: number;
  title: T;
  excerpt: T;
  tags: string[];
  sections: PostSection[];
};

export const posts: Post[] = [
  {
    slug: 'from-idea-to-app-store',
    category: { en: 'Build Apps', so: 'Dhisidda Apps' },
    date: '2026-11-18',
    readMinutes: 6,
    title: {
      en: 'From Idea to App Store: How I Build a Mobile App',
      so: 'Fikrad ilaa App Store: Sida Aan U Dhiso App Moobayl',
    },
    excerpt: {
      en: 'The steps I follow to take an app from a sketch to iOS and Android, without wasting weeks on the wrong things.',
      so: 'Tallaabooyinka aan raaco si aan app uga qaado sawir gacmeed ilaa iOS iyo Android, anigoo aan toddobaadyo ku lumin waxyaabo khaldan.',
    },
    tags: ['React Native', 'Flutter', 'Expo'],
    sections: [
      {
        heading: { en: 'Start with one core flow', so: 'Ku bilow hal socod oo muhiim ah' },
        body: [
          {
            en: 'Every app has one action that matters most. For a real estate app it is “find a home and message the owner”. For a menu app it is “scan, order, pay”. I design and build that single flow first, end to end, before any settings screen or profile page.',
            so: 'App kasta wuxuu leeyahay hal ficil oo ugu muhiimsan. App guryaha waa “hel guri oo u dir fariin milkiilaha”. App menu-ga waa “iskaan, dalbo, bixi”. Socodkaas keliya ayaan marka hore naqshadeeyaa oo dhisaa bilow ilaa dhammaad, ka hor shaashad settings ama profile.',
          },
        ],
      },
      {
        heading: { en: 'Design the screens before the code', so: 'Naqshadee shaashadaha ka hor koodka' },
        body: [
          {
            en: 'I lay out every screen of the core flow first, with real content, not lorem ipsum. Real prices, real neighbourhood names, real Somali text. It shows immediately where a label is too long or a button is hard to reach with a thumb.',
            so: 'Marka hore waxaan diyaariyaa shaashad kasta oo socodka muhiimka ah, anigoo isticmaalaya xog dhab ah, ma aha qoraal been ah. Qiimo dhab ah, magacyo xaafado dhab ah, qoraal Soomaali ah oo dhab ah. Isla markiiba waxay muujisaa meesha calaamad aad u dheer tahay ama badhan suulka ku adag yahay.',
          },
        ],
      },
      {
        heading: { en: 'One codebase, two stores', so: 'Hal kood, laba store' },
        body: [
          {
            en: 'With React Native (Expo) or Flutter, one codebase ships to both iOS and Android. I pick React Native when the team already knows React and the web, and Flutter when the app needs heavy custom UI and animation.',
            so: 'React Native (Expo) ama Flutter, hal kood ayaa gaara iOS iyo Android labadaba. Waxaan doortaa React Native marka kooxdu horay u taqaan React iyo web-ka, Flutter-na marka app-ku u baahan yahay UI iyo animation badan oo gaar ah.',
          },
        ],
      },
      {
        heading: { en: 'Ship early, then listen', so: 'Daabac goor hore, kadib dhegeyso' },
        body: [
          {
            en: 'A first version in real users’ hands teaches more than another month of planning. I release to a small group first through TestFlight and Google Play internal testing, fix what they hit, then go public.',
            so: 'Nooc koowaad oo gacanta isticmaalayaal dhab ah gala wuxuu baraa wax ka badan bil kale oo qorshayn ah. Marka hore waxaan u sii daayaa koox yar anigoo adeegsanaya TestFlight iyo tijaabada gudaha ee Google Play, waxaan hagaajiyaa waxa ay la kulmaan, kadibna dadweynaha ayaan u furaa.',
          },
        ],
      },
    ],
  },
  {
    slug: 'nextjs-full-stack-in-production',
    category: { en: 'Technology', so: 'Tignoolajiyad' },
    date: '2026-10-30',
    readMinutes: 7,
    title: {
      en: 'Next.js as a Full-Stack Framework: What I Use in Production',
      so: 'Next.js oo ah Framework Full-Stack: Waxa Aan Production Ku Isticmaalo',
    },
    excerpt: {
      en: 'Server components, API routes, caching and deployment: the parts of Next.js that save me the most time on real projects.',
      so: 'Server components, API routes, caching iyo daabacaad: qaybaha Next.js ee waqtiga ugu badan iga badbaadiya mashaariicda dhabta ah.',
    },
    tags: ['Next.js', 'TypeScript', 'React'],
    sections: [
      {
        heading: { en: 'Server first, client where it counts', so: 'Server marka hore, client meesha loo baahan yahay' },
        body: [
          {
            en: 'Pages render on the server by default, so users get content fast and search engines can read it. I only mark a component as a client component when it needs state, effects or browser APIs, like a form, a map or an animation.',
            so: 'Bogaggu server-ka ayay ku samaysmaan si caadi ah, sidaas darteed isticmaaluhu si degdeg ah ayuu xogta u helaa, search engine-yaduna way akhrin karaan. Component waxaan ka dhigaa client component keliya marka uu u baahan yahay state, effects ama API-yada browser-ka, sida foom, khariidad ama animation.',
          },
        ],
      },
      {
        heading: { en: 'The API lives next to the UI', so: 'API-gu wuxuu la deggan yahay UI-ga' },
        body: [
          {
            en: 'Route handlers and server actions let the same project own its backend: validate input with Zod, talk to PostgreSQL or Supabase, and return typed results. For small and medium products this removes a whole separate service to deploy.',
            so: 'Route handlers iyo server actions waxay u oggolaadaan isla mashruuca inuu yeesho backend-kiisa: ku hubi xogta Zod, la hadal PostgreSQL ama Supabase, oo soo celi natiijooyin nooc leh. Alaabta yar iyo dhexdhexaadka ah, tani waxay meesha ka saartaa adeeg gooni ah oo kale oo la daabaco.',
          },
        ],
      },
      {
        heading: { en: 'Validate on the server, always', so: 'Server-ka ku hubi, mar walba' },
        body: [
          {
            en: 'Client-side checks are for a nicer experience; the server is where rules are enforced. Every form I ship is validated twice: once in the browser for quick feedback, and again on the server before anything touches the database.',
            so: 'Hubinta dhinaca browser-ka waxay u tahay waayo-aragnimo wanaagsan; server-ka ayaa ah meesha sharciyada lagu fuliyo. Foom kasta oo aan daabaco laba jeer ayaa la hubiyaa: mar browser-ka si degdeg ah, mar kalena server-ka ka hor inta aan wax database-ka la gaarin.',
          },
        ],
      },
      {
        heading: { en: 'Deploy on every push', so: 'Daabac push kasta' },
        body: [
          {
            en: 'Connecting the repository to Vercel or Cloudflare means every push to main is built and deployed automatically, and every pull request gets a preview link to review before it goes live.',
            so: 'Ku xirista repository-ga Vercel ama Cloudflare waxay ka dhigan tahay in push kasta oo main loo diro si toos ah loo dhiso oo loo daabaco, pull request kastana wuxuu helaa link preview ah oo la eego ka hor inta aan la daabicin.',
          },
        ],
      },
    ],
  },
  {
    slug: 'apis-mobile-apps-love',
    category: { en: 'Build Apps', so: 'Dhisidda Apps' },
    date: '2026-10-08',
    readMinutes: 6,
    title: {
      en: 'Designing APIs That Mobile Apps Love',
      so: 'Naqshadaynta API-yada Ay Jecel Yihiin Apps-ka Moobaylku',
    },
    excerpt: {
      en: 'Phones lose signal, switch networks and sleep in pockets. Here is how I shape APIs so apps stay fast and reliable anyway.',
      so: 'Taleefannadu way lumiyaan shabakadda, beddelaan network-ga oo jeebka ayay ku seexdaan. Halkan waa sida aan API-yada u qaabeeyo si apps-ku u sii ahaadaan kuwo degdeg ah oo la isku halleyn karo.',
    },
    tags: ['REST', 'Node.js', 'Offline-first'],
    sections: [
      {
        heading: { en: 'Send only what the screen needs', so: 'Dir keliya waxa shaashaddu u baahan tahay' },
        body: [
          {
            en: 'A list screen does not need every field of every record. I return small, paginated responses shaped for each screen, which keeps the app fast on slow mobile data.',
            so: 'Shaashad liis ah uma baahna meel kasta oo diiwaan kasta. Waxaan soo celiyaa jawaabo yaryar oo bog-bog loo qaybiyey oo shaashad kasta loo qaabeeyey, taasoo app-ka ka dhigaysa mid degdeg ah xitaa marka internetku gaabis yahay.',
          },
        ],
      },
      {
        heading: { en: 'Plan for no connection', so: 'U diyaargarow internet la’aan' },
        body: [
          {
            en: 'The app keeps recently viewed data on the device and queues actions like “send message” when offline. When the connection returns, the queue syncs. Requests carry an idempotency key so a retry never creates a duplicate.',
            so: 'App-ku wuxuu taleefanka ku kaydiyaa xogta dhowaan la eegay, wuxuuna safka geliyaa ficillada sida “dir fariin” marka internet la’aan tahay. Marka xiriirku soo laabto, safku wuu isku xirmaa. Codsi kastaa wuxuu wataa fure gaar ah si dib-u-isku-dayga aanu u abuurin nuqul labaad.',
          },
        ],
      },
      {
        heading: { en: 'Clear errors, consistent shape', so: 'Khaladaad cad, qaab isku mid ah' },
        body: [
          {
            en: 'Every error comes back in the same shape with a code the app understands and a message a person can read. The app then shows something useful, like “Check your connection and try again”, instead of a blank screen.',
            so: 'Khalad kastaa wuxuu ku soo noqdaa qaab isku mid ah oo leh kood uu app-ku fahmo iyo fariin qof akhrin karo. App-ku kadib wuxuu muujiyaa wax faa’iido leh, sida “Hubi internet-kaaga oo mar kale isku day”, halkii uu ka muujin lahaa shaashad madhan.',
          },
        ],
      },
      {
        heading: { en: 'Security on the server', so: 'Ammaanka server-ka' },
        body: [
          {
            en: 'Tokens are stored in the phone’s secure storage, and every rule about who can see or change what is enforced on the server, for example with row-level security in Supabase or PostgreSQL.',
            so: 'Token-nada waxaa lagu kaydiyaa kaydka ammaanka ah ee taleefanka, sharci kasta oo ku saabsan cidda arki karta ama beddeli karta waxna server-ka ayaa lagu fuliyaa, tusaale ahaan row-level security ee Supabase ama PostgreSQL.',
          },
        ],
      },
    ],
  },
  {
    slug: 'ai-features-users-actually-use',
    category: { en: 'Innovation', so: 'Hal-abuur' },
    date: '2026-09-21',
    readMinutes: 5,
    title: {
      en: 'AI Inside Everyday Apps: Features People Actually Use',
      so: 'AI Gudaha Apps-ka Maalinlaha ah: Astaamaha Dadku Dhab Ahaan Isticmaalaan',
    },
    excerpt: {
      en: 'The best AI features are small and save real time, like writing a property description for an agent in seconds.',
      so: 'Astaamaha AI ee ugu fiican waa kuwo yaryar oo waqti dhab ah badbaadiya, sida inaad wakiil u qorto sharraxaadda guri ilbiriqsiyo gudahood.',
    },
    tags: ['AI', 'Product', 'UX'],
    sections: [
      {
        heading: { en: 'Start from a boring task', so: 'Ka bilow hawl caajis ah' },
        body: [
          {
            en: 'In a real estate app, agents hate writing listing descriptions. A generator that turns the facts they already entered (rooms, area, price, neighbourhood) into a clean description is used every day, because it removes real work.',
            so: 'App guryaha, wakiilladu ma jecla inay qoraan sharraxaadda liisaska. Qalab u beddela xogta ay horay u geliyeen (qolalka, bedka, qiimaha, xaafadda) sharraxaad nadiif ah maalin kasta ayaa la isticmaalaa, sababtoo ah wuxuu meesha ka saaraa shaqo dhab ah.',
          },
        ],
      },
      {
        heading: { en: 'Keep the human in control', so: 'Aadanaha ha gacanta ku hayo' },
        body: [
          {
            en: 'AI output is a draft, never the final word. The user can edit it before publishing, and the app makes clear which text was generated.',
            so: 'Waxa AI-gu soo saaro waa qabyo, ma aha go’aanka kama dambaysta ah. Isticmaaluhu wuu beddeli karaa ka hor daabacaadda, app-kuna wuxuu si cad u muujiyaa qoraalka la sameeyey.',
          },
        ],
      },
      {
        heading: { en: 'Somali and English', so: 'Soomaali iyo Ingiriisi' },
        body: [
          {
            en: 'For users in Somalia, the same feature should work in Somali. Testing prompts and outputs in both languages early avoids features that only make sense to half the audience.',
            so: 'Isticmaalayaasha Soomaaliya, isla astaantu waa inay ku shaqeysaa Soomaali. Tijaabinta prompt-yada iyo natiijooyinka labada luqadood goor hore waxay ka hortagtaa astaamo macno u yeesha keliya kala bar dhagaystayaasha.',
          },
        ],
      },
    ],
  },
  {
    slug: 'building-software-for-somalia',
    category: { en: 'Innovation', so: 'Hal-abuur' },
    date: '2026-08-30',
    readMinutes: 6,
    title: {
      en: 'Building Software for Somalia: Slow Networks, Mobile Money and Two Languages',
      so: 'Dhisidda Software Soomaaliya: Internet Gaabis Ah, Lacag Moobayl iyo Laba Luqadood',
    },
    excerpt: {
      en: 'What changes when your users pay with Zaad and e-Dahab, browse on mid-range Android phones and switch between Somali and English.',
      so: 'Waxa is beddela marka isticmaalayaashaadu ku bixiyaan Zaad iyo e-Dahab, ku daalacdaan taleefanno Android dhexdhexaad ah, oo ay u kala gudbaan Soomaali iyo Ingiriisi.',
    },
    tags: ['Local payments', 'Performance', 'i18n'],
    sections: [
      {
        heading: { en: 'Design for the network first', so: 'Marka hore u naqshadee internet-ka' },
        body: [
          {
            en: 'Compressed images, small pages and cached data matter more than any animation. I test on a mid-range Android phone on mobile data, not only on a fast laptop.',
            so: 'Sawirro la cadaadiyey, bogag yaryar iyo xog la kaydiyey ayaa ka muhiimsan animation kasta. Waxaan ku tijaabiyaa taleefan Android dhexdhexaad ah oo internet moobayl ah, ma aha keliya laptop degdeg ah.',
          },
        ],
      },
      {
        heading: { en: 'Pay the way people already pay', so: 'U bixi sida dadku horay u bixiyaan' },
        body: [
          {
            en: 'Cards are not how most people pay here. Supporting Zaad, e-Dahab and Sahal, as in HoyiHel, removes the biggest reason people drop out at checkout.',
            so: 'Kaararku ma aha sida dadka badankiisu halkan wax ugu bixiyaan. Taageeridda Zaad, e-Dahab iyo Sahal, sida HoyiHel, waxay meesha ka saartaa sababta ugu weyn ee dadku uga tagaan bixinta.',
          },
        ],
      },
      {
        heading: { en: 'Somali and English from day one', so: 'Soomaali iyo Ingiriisi maalinta koowaad' },
        body: [
          {
            en: 'Adding a second language later is painful. Keeping every label in a translation file from the start, and testing longer Somali words in the layout, saves a redesign.',
            so: 'Ku darista luqad labaad mar dambe way adag tahay. Inaad calaamad kasta ku hayso fayl turjumaad ah bilowga, oo aad naqshadda ku tijaabiso erayada Soomaaliga ee dhaadheer, waxay kaa badbaadisaa dib-u-naqshadayn.',
          },
        ],
      },
    ],
  },
  {
    slug: 'my-full-stack-toolkit-2026',
    category: { en: 'Technology', so: 'Tignoolajiyad' },
    date: '2026-08-05',
    readMinutes: 5,
    title: {
      en: 'The Full-Stack Toolkit I Use in 2026',
      so: 'Qalabka Full-Stack Ee Aan Isticmaalo 2026',
    },
    excerpt: {
      en: 'The tools I reach for on web, mobile, backend and deployment, and why each one earns its place.',
      so: 'Qalabka aan u adeegsado web, moobayl, backend iyo daabacaad, iyo sababta mid kastaa mudan yahay booskiisa.',
    },
    tags: ['Stack', 'Tools', 'DevOps'],
    sections: [
      {
        heading: { en: 'Web', so: 'Web' },
        body: [
          {
            en: 'Next.js or TanStack Start with TypeScript and Tailwind CSS. Typed end to end, fast to build, and easy to hand over.',
            so: 'Next.js ama TanStack Start oo leh TypeScript iyo Tailwind CSS. Nooc leh bilow ilaa dhammaad, degdeg in la dhiso, oo fudud in la wareejiyo.',
          },
        ],
      },
      {
        heading: { en: 'Mobile', so: 'Moobayl' },
        body: [
          {
            en: 'React Native with Expo for apps that share logic with a React web app; Flutter for apps that need rich custom UI.',
            so: 'React Native iyo Expo apps-ka la wadaaga caqliga web app React ah; Flutter apps-ka u baahan UI gaar ah oo qani ah.',
          },
        ],
      },
      {
        heading: { en: 'Backend & data', so: 'Backend & xog' },
        body: [
          {
            en: 'Node.js APIs, PostgreSQL with Drizzle ORM, and Supabase or Firebase when a project needs auth, storage and realtime quickly. Zod validates every input.',
            so: 'API-yo Node.js ah, PostgreSQL iyo Drizzle ORM, iyo Supabase ama Firebase marka mashruucu si degdeg ah ugu baahdo auth, kayd iyo realtime. Zod ayaa hubiya xog kasta oo soo gasha.',
          },
        ],
      },
      {
        heading: { en: 'Shipping', so: 'Daabacaad' },
        body: [
          {
            en: 'GitHub for code review, Vitest for tests, and Vercel or Cloudflare Workers for deployment with automatic previews.',
            so: 'GitHub dib-u-eegista koodka, Vitest tijaabooyinka, iyo Vercel ama Cloudflare Workers daabacaadda oo leh preview toos ah.',
          },
        ],
      },
    ],
  },
];
