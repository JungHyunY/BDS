/**
 * @type {import('tailwindcss').Config}
 * Official Tailwind CSS Preset for Blueward Design System (BDS) v2.0
 */
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bds: {
          border: {
            DEFAULT: '#E2E8F0',
            subtle: '#F1F5F9',
            hover: '#CBD5E1',
            active: '#0066FF',
            dark: '#1C284E'
          },
          surface: {
            canvas: '#F8FAFC',
            card: '#FFFFFF',
            muted: '#F1F5F9',
            'dark-canvas': '#060B18',
            'dark-card': '#0B132B',
            'dark-elevated': '#111C3D'
          },
          primary: {
            DEFAULT: '#0066FF',
            50: '#EFF6FF',
            100: '#DBEAFE',
            500: '#0066FF',
            600: '#0052CC',
            700: '#1D4ED8',
            900: '#0B132B'
          },
          cyan: {
            DEFAULT: '#00C2FF',
            400: '#38BDF8',
            500: '#00C2FF'
          },
          sapphire: {
            700: '#263563',
            800: '#1C284E',
            850: '#111C3D',
            900: '#0B132B',
            950: '#060B18'
          },
          editorial: {
            marker: '#FF6F1E',
            'marker-soft': '#FFF4ED',
            sienna: '#CE500A',
            'dew-drop': '#F7EFE9',
            ink: '#2B1A07',
            charcoal: '#171717'
          }
        }
      },
      fontFamily: {
        sans: ['"Pretendard Variable"', 'Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace']
      },
      borderRadius: {
        bds: 'var(--bds-radius, 10px)',
        'bds-pill': '20px',
        'bds-card': 'var(--bds-radius, 10px)'
      },
      boxShadow: {
        'bds-tactile': '0 1px 2px 0 rgba(6, 11, 24, 0.06), 0 1px 3px 0 rgba(6, 11, 24, 0.04)'
      }
    }
  }
};
