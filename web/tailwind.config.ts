import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gb: {
          bg: '#fafafa',
          white: '#ffffff',
          brand25: '#f8f7ff',
          brand50: '#f1f0fc',
          brand100: '#e2e0f8',
          brand200: '#c5bff0',
          brand300: '#a79be6',
          brand400: '#8a78db',
          purple: '#6e56cf',
          purple600: '#5643b8',
          purple700: '#3f2f94',
          purple800: '#2a1f63',
          lavender: '#f6f2fd',
          navy: '#151e3d',
          navy800: '#18183f',
          navyCase: '#1a1238',
          navyTestimonial: '#1f2d5c',
          textPrimary: '#151e3d',
          textSecondary: '#303052',
          textMuted: '#494966',
          textSubtle: '#62627a',
          textLight: '#8b8b9c',
          border100: '#eeeef2',
          border200: '#d2d2db',
          border300: '#b1b1be',
          success: '#64b513',
          danger: '#ff3c3c',
          tealDeep: '#17634e',
          tealSoft: '#a1ded2',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'Arial', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'IBM Plex Mono', 'Consolas', 'monospace'],
        pen: ['var(--font-hand-pen)', 'Kalam', 'cursive'],
      },
      maxWidth: {
        gb: '80rem',
        gbMed: '64rem',
        gbSmall: '48rem',
      },
      borderRadius: {
        gbXs: '0.5rem',
        gbSm: '0.75rem',
        gbMd: '1rem',
        gbLg: '1.5rem',
        gbXl: '2rem',
      },
      boxShadow: {
        gbPill: '0 4px 20px rgba(80, 80, 80, 0.05)',
        gbCard: '0 10px 36px rgba(21, 30, 61, 0.07), 0 1px 3px rgba(21, 30, 61, 0.04)',
        gbFloat: '0 24px 60px rgba(21, 30, 61, 0.18), 0 4px 16px rgba(21, 30, 61, 0.08)',
        gbDropdown: '0 20px 48px rgba(21, 30, 61, 0.12), 0 2px 8px rgba(21, 30, 61, 0.05)',
      },
    },
  },
  plugins: [],
};

export default config;
