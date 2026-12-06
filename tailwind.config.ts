import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.ts'],
  theme: {
    extend: {
      colors: {
        // Palette: Bordo #6C151E, Green #0F3D3A, Cream #F5DABF.
        // `accent` is cream so labels and dots stay readable on the green surfaces;
        // bordo carries the primary actions.
        accent: '#F5DABF',
        cream: { DEFAULT: '#F5DABF', 100: '#FBEFE3' },
        bordo: { DEFAULT: '#6C151E', light: '#8E2431', dark: '#4E0F16' },
        // Hero brand set from the creative brief.
        // Named 'pine' so Tailwind's own emerald scale (used by card gradients) stays intact.
        pine: { DEFAULT: '#092A25', deep: '#0B211E' },
        copper: { DEFAULT: '#C0835A', light: '#D9A27A' },
        forest: { 950: '#051816', 900: '#082422', 850: '#0B2F2D', 800: '#0F3D3A', 700: '#14504B', 600: '#1C625C' },
        ink: { 900: '#0F172A', 600: '#334155', 400: '#64748B' },
        mist: { 50: '#F8F9FA', 100: '#F2F4F7' },
      },
      borderRadius: {
        'glass-sm': '28px',
        glass: '32px',
        'glass-lg': '36px',
      },
      boxShadow: {
        lux: '0 24px 80px -24px rgba(3,15,14,0.55)',
        'lux-sm': '0 12px 40px -16px rgba(3,15,14,0.45)',
        glow: '0 0 32px rgba(245,218,191,0.28)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-sora)', 'sans-serif'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
