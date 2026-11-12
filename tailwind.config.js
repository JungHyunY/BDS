import { colors } from './src/tokens/colors';
import { typography } from './src/tokens/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bds: {
          ...colors.bds,
          primary: colors.brand.primary,
          'primary-hover': colors.brand.primaryHover,
          electric: colors.brand.electric,
          sapphire: colors.sapphire,
          editorial: colors.editorial,
        },
        brand: colors.brand,
        editorial: colors.editorial,
        sapphire: colors.sapphire,
      },
      fontFamily: {
        sans: typography.fontFamily.sans.split(', '),
        mono: typography.fontFamily.mono.split(', '),
      },
      borderRadius: {
        bds: 'var(--bds-radius, 10px)',
        'bds-pill': '20px',
        'bds-card': 'var(--bds-radius, 10px)',
      },
      boxShadow: {
        'bds-card': '0 1px 2px 0 rgba(6, 11, 24, 0.05)',
        'bds-elevated': '0 10px 25px -5px rgba(6, 11, 24, 0.12), 0 4px 10px -6px rgba(6, 11, 24, 0.08)',
      }
    },
  },
  plugins: [],
};
