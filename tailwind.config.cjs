/** @type {import('tailwindcss').Config} */
module.exports = {
  // Toggle dark mode by adding/removing 'dark' class on <html>
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Playfair Display: elegant serif for headings
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        // Plus Jakarta Sans: friendly, modern body font
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        // DM Mono: subtle mono for labels/tags
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        // Warm cream backgrounds
        cream: {
          50:  '#fdfaf5',
          100: '#faf4e8',
          200: '#f4e9d0',
        },
        // Terracotta accent — warm, human, memorable
        terra: {
          DEFAULT: '#c96a3a',
          light:   '#e08050',
          dark:    '#a0502a',
        },
        // Sage green — soft complementary
        sage: {
          DEFAULT: '#7a9e7e',
          light:   '#a8c5ac',
          dark:    '#567a5a',
        },
        // Warm dark for text
        ink: {
          DEFAULT: '#2d2520',
          soft:    '#6b5c52',
          muted:   '#a09088',
        },
        // Dark mode surfaces
        night: {
          DEFAULT: '#1c1714',
          card:    '#251f1a',
          border:  '#352d27',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease forwards',
        'fade-in':    'fadeIn 0.5s ease forwards',
        'blob':       'blob 8s infinite ease-in-out',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        blob: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%':      { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
        },
      },
    },
  },
  plugins: [],
};
