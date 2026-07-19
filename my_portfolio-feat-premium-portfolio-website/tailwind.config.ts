import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.ts'],
  theme: {
    extend: {
      colors: {
        accent: '#39FF14',
        ink: { 900: '#0F172A', 600: '#334155', 400: '#64748B' },
        mist: { 50: '#F8F9FA', 100: '#F2F4F7' },
      },
      borderRadius: {
        'glass-sm': '28px',
        glass: '32px',
        'glass-lg': '36px',
      },
      boxShadow: {
        lux: '0 24px 80px -24px rgba(15,23,42,0.18)',
        'lux-sm': '0 12px 40px -16px rgba(15,23,42,0.14)',
        glow: '0 0 32px rgba(57,255,20,0.35)',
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
