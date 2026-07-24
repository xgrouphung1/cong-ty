import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        lantern: {
          DEFAULT: '#b3252b',
          deep: '#7d1418',
        },
        charcoal: '#161210',
        ink: '#221c18',
        washi: '#f4ead6',
        paper: '#efe3c9',
        gold: {
          DEFAULT: '#d99a2b',
          soft: '#e8b74e',
        },
        muted: '#a8977c',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        romaji: '0.35em',
        wide2: '0.18em',
      },
      maxWidth: {
        editorial: '78rem',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'grain-shift': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -5%)' },
          '30%': { transform: 'translate(3%, -8%)' },
          '50%': { transform: 'translate(-4%, 6%)' },
          '70%': { transform: 'translate(6%, 3%)' },
          '90%': { transform: 'translate(-2%, 5%)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'grain-shift': 'grain-shift 0.8s steps(4) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
