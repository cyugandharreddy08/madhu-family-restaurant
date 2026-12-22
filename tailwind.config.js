/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        telugu: ['"Noto Sans Telugu"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // Timber Slat & Kurnool Heritage Ramp
        timber: {
          950: '#120D09', // Deepest background under roof
          900: '#18110D', // Page base
          850: '#221812', // Rich vertical wood slat card
          800: '#2E2018', // Raised wood surface & inputs
          700: '#3D2B21', // Borders and slats
          600: '#543C2E',
          500: '#9E8C7F', // Muted text
          400: '#D4C5B8', // Secondary text
          300: '#E8DED5',
          100: '#FFF8F0', // Primary warm ivory text
        },
        // Madhu Signboard Crimson Red
        madhu: {
          DEFAULT: '#DC2626',
          dark: '#B91C1C',
          light: '#EF4444',
          glow: 'rgba(220, 38, 38, 0.4)',
        },
        // Warm Amber / Gold Lighting
        amberGlow: {
          DEFAULT: '#F59E0B',
          warm: '#D97706',
          muted: 'rgba(245, 158, 11, 0.15)',
        },
        // Veg / Non-Veg Standard Indicators
        foodVeg: '#22C55E',
        foodNonVeg: '#EF4444',
      },
      boxShadow: {
        'madhu-sign': '0 4px 20px rgba(220, 38, 38, 0.35)',
        'wood-card': '0 4px 16px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        'amber-glow': '0 0 25px rgba(245, 158, 11, 0.25)',
      },
      borderRadius: {
        control: '8px',
        card: '12px',
        panel: '16px',
      }
    },
  },
  plugins: [],
}
