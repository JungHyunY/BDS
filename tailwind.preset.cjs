/**
 * @type {import('tailwindcss').Config}
 * Official Tailwind CSS Preset for Blueward Design System (BDS)
 */
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bds: {
          primary: {
            DEFAULT: '#0066FF',
            50: '#EFF6FF',
            100: '#DBEAFE',
            500: '#3B82F6',
            600: '#0066FF',
            700: '#1D4ED8',
            900: '#1E3A8A'
          },
          cyan: {
            DEFAULT: '#00C2FF',
            400: '#38BDF8',
            500: '#00C2FF'
          },
          sapphire: {
            800: '#1C284E',
            850: '#111C3D',
            900: '#0B132B',
            950: '#060B18'
          }
        }
      },
      fontFamily: {
        sans: ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace']
      },
      borderRadius: {
        bds: '12px'
      }
    }
  }
};
