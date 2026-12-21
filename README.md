<div align="center">

<img src="docs/readme/header.svg" alt="EnG. Shiine — Full-Stack Software Engineer · Web & Mobile. Design · Develop · Deliver." width="100%" />

<br />

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-18-087EA4?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-0B211E?style=for-the-badge&logo=threedotjs&logoColor=white)](https://docs.pmnd.rs/react-three-fiber)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-A66A43?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

**The personal portfolio of EnG. Shiine** — full-stack software engineer, mobile app developer and co-founder of Mareeg Softwares.
A cinematic 3D hero, real case studies with working system flows, and every word in **English and Somali**.

[Overview](#-overview) · [Screenshots](#-screenshots) · [Features](#-features) · [Projects](#-featured-projects) · [Tech stack](#-tech-stack) · [Getting started](#-getting-started) · [Editing content](#-editing-content) · [Af-Soomaali](#-af-soomaali)

</div>

---

## ✦ Overview

This is the source of my portfolio: a fast, statically generated Next.js site that presents who I am, what I build and how I build it.

- **Hero** — an orbital 3D scene (network lattice, metal orbits with light trails, a spiral particle galaxy) built with React Three Fiber around my portrait.
- **About** — my story, my motto *Design · Develop · Deliver*, and a career timeline.
- **Services** — web development, apps development, ERP systems, web design, and branding & UI/UX.
- **Featured Work** — six real projects, apps first, each with a case study and an interactive *How it works* flow.
- **Work Experience & Internships** — ATS-friendly roles, technical expertise with brand icons, and soft skills.
- **Blog** — six articles on technology, building apps and innovation, each readable on its own page.

<div align="center">
  <img src="docs/readme/hero.jpg" alt="Portfolio hero: headline, portrait and the orbital 3D scene" width="100%" />
</div>

## ✦ Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/readme/about.jpg" alt="About section with motto and career timeline" /></td>
    <td width="50%"><img src="docs/readme/services.jpg" alt="Services section" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>About</b> — story, motto and timeline</sub></td>
    <td align="center"><sub><b>Services</b> — what I do, linked to real projects</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/apps.jpg" alt="Featured Work: mobile app showcase with real screens" /></td>
    <td width="50%"><img src="docs/readme/how-it-works.jpg" alt="Interactive How it works system flow" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Featured Work</b> — apps shown on real screens</sub></td>
    <td align="center"><sub><b>How it works</b> — the live system flow of each product</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/expertise.jpg" alt="Technical expertise table with brand icons and soft skills" /></td>
    <td width="50%" align="center"><img src="docs/readme/mobile.jpg" alt="Mobile layout of the hero" height="420" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Experience</b> — technical expertise and soft skills</sub></td>
    <td align="center"><sub><b>Mobile</b> — responsive from 320&nbsp;px up</sub></td>
  </tr>
</table>

## ✦ Features

| | Feature | Details |
|:--:|---|---|
| 🪐 | **Orbital 3D hero** | React Three Fiber + drei: lattice sphere with travelling pulses, three tilted orbits with satellites and light trails, a 5,000-particle galaxy, studio lighting from local light panels (no HDR download). |
| 🧭 | **Interactive “How it works”** | Each case study plays the product’s real flow step by step: the live path between parts of the system lights up and the actual call and response are shown, with the matching app screen. |
| 📱 | **Apps first** | HoyiHel and FH Glow lead Featured Work with phone showcases of their real screens, platforms, key figures and stack. |
| 🌍 | **English & Somali** | One toggle switches every section, case study and article; the choice is remembered. |
| 🧾 | **ATS-friendly experience** | Semantic roles, dates and bullets with company logos, a technical expertise table with official brand icons, and soft skills. |
| ✍️ | **Real blog** | Six articles at `/blog/[slug]`, statically generated, with sharing and “read next”. |
| ⚡ | **Performance** | Static generation for every page, the 3D bundle lazy-loaded on the client, rendering paused when the hero is off screen, lighter scene on phones. |
| ♿ | **Accessibility** | `prefers-reduced-motion` respected (still frame, no auto-play), semantic headings and lists, labelled controls, 44 px touch targets, static fallback when WebGL is unavailable. |

## ✦ Featured projects

Names and facts match the [Mareeg Softwares](https://mareegsoftwares.net) site; tech and features come from each project’s own source.

<table>
  <tr>
    <td width="33%"><img src="public/projects/hoyihel/villa.jpg" alt="HoyiHel" /><br /><b>HoyiHel – Real Estate Marketplace</b><br /><sub>Flutter · Riverpod · Supabase (RLS) · Google Maps<br />Rent, buy, sell and book stays with verified agents and mobile-money payments.</sub></td>
    <td width="33%"><img src="public/projects/fhglow/cover.jpg" alt="FH Glow" /><br /><b>FH Glow – Skincare Shopping App</b><br /><sub>Flutter · Riverpod · Laravel API · Sanctum<br />Browse, cart, checkout with M-Pesa / Waafi / PayPal / card, and order tracking.</sub></td>
    <td width="33%"><img src="public/projects/mareeg/site.jpg" alt="Mareeg Softwares" /><br /><b>Mareeg Softwares – Company Website</b><br /><sub>TanStack Start · React 19 · Supabase · Cloudflare Workers<br />Services, 11 delivered projects and enquiries, deployed on every push.</sub></td>
  </tr>
  <tr>
    <td width="33%"><img src="public/projects/ptms/portal.jpg" alt="PTMS" /><br /><b>PTMS – Puntland Teacher Management</b><br /><sub>React · TypeScript · shadcn/ui · jsPDF<br />Teacher registry, directory, admin management and PDF reports.</sub></td>
    <td width="33%"><img src="public/projects/quizlet/class.jpg" alt="Somali Quizlet" /><br /><b>Somali Quizlet</b><br /><sub>React · TypeScript · Supabase<br />Timed quizzes for Form 1–4 and university, points and leaderboards.</sub></td>
    <td width="33%"><img src="public/projects/dalabplus/restaurant.jpg" alt="DalabPlus" /><br /><b>DalabPlus – Digital Menu</b><br /><sub>React · Firebase · PWA<br />QR table ordering, kitchen display, loyalty and sales analytics.</sub></td>
  </tr>
</table>

## ✦ Tech stack

| Layer | Tools |
|---|---|
| Framework | Next.js 14 (App Router, static generation), React 18, TypeScript (strict) |
| Styling | Tailwind CSS 3 with brand tokens (`pine`, `forest`, `cream`, `bordo`, `copper`) |
| 3D | Three.js, React Three Fiber, drei (Environment + Lightformer, Trail, Float, RoundedBox) |
| Motion | Framer Motion (transform/opacity only, reduced-motion aware) |
| Icons | `simple-icons` for official brand marks, hand-drawn SVG glyphs for concepts |
| Fonts | Inter and Sora via `next/font` |

## ✦ Project structure

```text
app/
├── page.tsx                  # Home: Hero · About · Services · Projects · Experience · Blog · Contact
├── layout.tsx                # Fonts, metadata, navbar, footer, language provider
├── projects/[slug]/          # Case study pages (statically generated) + loading skeleton
└── blog/[slug]/              # Article pages (statically generated) + loading skeleton
components/
├── Hero.tsx · Hero3DScene.tsx · Hero3DContent.tsx   # Hero copy, 3D wrapper (lazy, fallback), 3D scene
├── About.tsx · Services.tsx · Projects.tsx · Experience.tsx · Blog.tsx · Contact.tsx
├── CaseStudy.tsx · SystemFlow.tsx                    # Case study page and the interactive flow
├── BlogPost.tsx · SkillIcon.tsx · Navbar.tsx · Footer.tsx
lib/
├── data.ts                   # Projects list, career timeline
├── projectDetails.ts         # Case-study content: problem, solution, outcome, workflow, features, stack
├── experience.ts             # Jobs, internships, technical expertise, soft skills
├── posts.ts                  # Blog articles
└── i18n.tsx                  # English / Somali provider and toggle
public/
├── projects/                 # Project covers, logos and real app screens
└── experience/               # Company logos
docs/readme/                  # Images used in this README
```

## ✦ Getting started

**Requirements:** Node.js 18.17 or newer and npm.

```bash
git clone https://github.com/shiine89/my-portfolio_update.git
cd my-portfolio_update
npm install
npm run dev
```

Open **http://localhost:3000**.

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build (type-checks and pre-renders all pages) |
| `npm run start` | Serve the production build |

> **Tip:** in development each page is compiled the first time you open it, which can take a few seconds. The production build is fully pre-rendered and opens instantly.

## ✦ Editing content

All copy is data, not markup, and every string has an English and a Somali version (`{ en: '…', so: '…' }`).

| To change… | Edit |
|---|---|
| Hero headline and buttons | `components/Hero.tsx` (`copy`) |
| About text, motto, stats | `components/About.tsx` |
| Career timeline | `lib/data.ts` → `journey` |
| Services | `components/Services.tsx` → `services` |
| Projects (cards) | `lib/data.ts` → `projects` |
| Case studies and *How it works* | `lib/projectDetails.ts` |
| Jobs, internships, skills | `lib/experience.ts` |
| Blog articles | `lib/posts.ts` |

Adding a project: add an entry to `projects` in `lib/data.ts`, a matching entry (same `slug`) in `lib/projectDetails.ts`, and its images under `public/projects/<slug>/`. The case study page is generated automatically.

## ✦ Deployment

The site is a standard Next.js app and deploys to **Vercel** with zero configuration: import the repository, keep the defaults (`npm run build`), and every push to `master` redeploys. No environment variables are required.

## ✦ Af-Soomaali

Kani waa koodka portfolio-ga **EnG. Shiine** — injineer software full-stack ah, horumariye apps moobayl ah, iyo la-aasaasaha Mareeg Softwares.

- **Hero 3D ah** oo nidaam wareegaya leh, sawirkayguna ku dhex jiro.
- **Mashaariic dhab ah** (HoyiHel, FH Glow, Mareeg, PTMS, Somali Quizlet, DalabPlus), mid kastana leh *Sida uu u shaqeeyo* oo si toos ah u muujinaya socodka nidaamka.
- **Khibradda shaqo & tababbarrada**, aqoonta farsamada iyo xirfadaha shakhsiga.
- **Laba luqadood:** badhanka **SO | EN** ayaa bogga oo dhan beddela.

Si aad u furto: `npm install` kadibna `npm run dev`, oo fur **http://localhost:3000**.

## ✦ Contact

<div align="center">

**Design · Develop · Deliver** — *Turning ideas into digital solutions.*

[![Email](https://img.shields.io/badge/Email-abdilaahishiine9%40gmail.com-A66A43?style=flat-square&logo=gmail&logoColor=white)](mailto:abdilaahishiine9@gmail.com)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-Chat-25D366?style=flat-square&logo=whatsapp&logoColor=white)](https://wa.me/252905816269)
[![GitHub](https://img.shields.io/badge/GitHub-shiine89-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/shiine89)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Eng._Shiine-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/eng-shiine-5a716729a)
[![Website](https://img.shields.io/badge/Web-engshiine.net-0F3D3A?style=flat-square&logo=googlechrome&logoColor=white)](https://www.engshiine.net)

<sub>© 2026 EnG. Shiine. All rights reserved. Project names, logos and screenshots belong to their respective owners.</sub>

</div>
