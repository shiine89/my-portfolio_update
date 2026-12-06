import {
  siCloudflare,
  siDart,
  siExpress,
  siFigma,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';
import type { SkillIcon as Icon } from '@/lib/experience';

// Named imports keep only these marks in the bundle.
const BRANDS: Record<string, SimpleIcon> = {
  react: siReact,
  nextjs: siNextdotjs,
  typescript: siTypescript,
  javascript: siJavascript,
  nodejs: siNodedotjs,
  express: siExpress,
  python: siPython,
  flutter: siFlutter,
  dart: siDart,
  postgresql: siPostgresql,
  supabase: siSupabase,
  firebase: siFirebase,
  figma: siFigma,
  git: siGit,
  github: siGithub,
  cloudflare: siCloudflare,
};

// Plain line glyphs for skills that are concepts, not brands.
const GLYPHS: Record<string, JSX.Element> = {
  sql: (
    <>
      <ellipse cx='12' cy='5' rx='8' ry='3' />
      <path d='M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3' />
    </>
  ),
  responsive: (
    <>
      <rect x='2' y='4' width='14' height='10' rx='1.5' />
      <path d='M6 18h6' />
      <rect x='17' y='9' width='5' height='11' rx='1.2' />
    </>
  ),
  deploy: (
    <>
      <path d='M12 15 9 12c1.5-4.5 5-8 10-9-1 5-4.5 8.5-9 10Z' />
      <path d='M9 12H5l2-4h4M12 15v4l4-2v-4M5 19c1-2 2-3 4-3' />
    </>
  ),
  saas: <path d='M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8H7Z' />,
  erp: (
    <>
      <rect x='3' y='3' width='7' height='7' rx='1.2' />
      <rect x='14' y='3' width='7' height='7' rx='1.2' />
      <rect x='3' y='14' width='7' height='7' rx='1.2' />
      <rect x='14' y='14' width='7' height='7' rx='1.2' />
    </>
  ),
  crm: (
    <>
      <circle cx='9' cy='8' r='3.5' />
      <path d='M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6' />
      <circle cx='17.5' cy='9' r='2.5' />
      <path d='M17 14c2.6 0 4.5 1.9 4.5 4.5' />
    </>
  ),
  api: <path d='M8 4c-2 0-3 1-3 3v2c0 1.5-1 2.5-2.5 3C4 12.5 5 13.5 5 15v2c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2c0 1.5 1 2.5 2.5 3-1.5.5-2.5 1.5-2.5 3v2c0 2-1 3-3 3' />,
};

export default function SkillIcon({ icon, size = 20 }: { icon: Icon; size?: number }) {
  if (icon.kind === 'brand') {
    const b = BRANDS[icon.id];
    if (!b) return null;
    return (
      <svg width={size} height={size} viewBox='0 0 24 24' fill={`#${b.hex}`} aria-hidden='true'>
        <path d={b.path} />
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='#0B211E'
      strokeWidth={1.7}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      {GLYPHS[icon.id]}
    </svg>
  );
}
