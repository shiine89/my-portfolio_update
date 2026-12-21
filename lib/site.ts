/**
 * One place for the site's public identity, used by metadata, the sitemap,
 * robots.txt and the structured data Google reads.
 *
 * NEXT_PUBLIC_SITE_URL overrides the address (e.g. when a custom domain is added).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://engshiine.vercel.app').replace(/\/$/, '');

export const SITE = {
  name: 'Eng. Shiine',
  // The ways people type the name into a search box.
  alternateNames: ['Eng Shiine', 'EnG Shiine', 'EnG. Shiine', 'Engineer Shiine', 'Shiine'],
  title: 'Eng. Shiine — Full-Stack Software Engineer & App Developer',
  description:
    'Eng. Shiine (Engineer Shiine) is a full-stack software engineer and mobile app developer in Garowe, Somalia, and co-founder of Mareeg Softwares. Web platforms, iOS & Android apps, ERP and SaaS systems.',
  jobTitle: 'Full-Stack Software Engineer & Mobile App Developer',
  email: 'abdilaahishiine9@gmail.com',
  locality: 'Garowe',
  region: 'Puntland',
  country: 'SO',
  github: 'https://github.com/shiine89',
  linkedin: 'https://www.linkedin.com/in/eng-shiine-5a716729a',
  company: { name: 'Mareeg Softwares', url: 'https://mareegsoftwares.net' },
};
