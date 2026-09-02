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
          // Brand Core Colors
          primary: {
            DEFAULT: '#0066FF',
            50: '#F0F6FF',
            100: '#E0EDFF',
            200: '#BAD6FF',
            300: '#7FB3FF',
            400: '#3D8CFF',
            500: '#0066FF',
            600: '#0052CC',
            700: '#003D99',
            800: '#002966',
            900: '#001433'
          },
          electric: {
            DEFAULT: '#00C2FF',
            50: '#F0FBFF',
            100: '#E0F7FE',
            500: '#00C2FF',
            600: '#0099CC'
          },
          // Sapphire Dark & Neutral Tokens
          sapphire: {
            950: '#060B18', // Deep Canvas
            900: '#0B132B', // Surface Base
            850: '#111C3D', // Elevated Surface
            800: '#1C284E', // Border Neutral
            700: '#2A3B6E'  // Highlight Border
          },
          // Semantic Tokens
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
          ai: '#8B5CF6'
        }
      },
      fontFamily: {
        sans: ['Pretendard', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'bds-primary': '0 10px 25px -5px rgba(0, 102, 255, 0.3)',
        'bds-electric': '0 10px 25px -5px rgba(0, 194, 255, 0.3)',
        'bds-card-light': '0 4px 20px -2px rgba(15, 23, 42, 0.06)',
        'bds-card-dark': '0 10px 30px -10px rgba(6, 11, 24, 0.8)'
      }
    },
  },
  plugins: [],
}
