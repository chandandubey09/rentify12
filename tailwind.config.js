/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', '"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1', // Premium Indigo Look
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        surface: {
          light: '#fdfcfb', // Lighter cream
          dark:  '#09090b', // Deep sleek zinc dark mode
        }
      },
      boxShadow: {
        'card':    '0 2px 20px rgba(0,0,0,0.04)',
        'card-lg': '0 12px 40px rgba(0,0,0,0.08)',
        'card-dark': '0 2px 20px rgba(0,0,0,0.3)',
        'card-lg-dark': '0 12px 40px rgba(0,0,0,0.4)',
        'glow':    '0 0 30px rgba(99,102,241,0.25)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2.25rem',
      },
      animation: {
        'fade-in':    'fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-up':   'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-in':   'slideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'shimmer':    'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn:    { from: { opacity: 0 },                   to: { opacity: 1 } },
        slideUp:   { from: { opacity: 0, transform: 'translateY(30px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideIn:   { from: { opacity: 0, transform: 'translateX(-20px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        pulseSoft: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.7 } },
        shimmer:   { from: { backgroundPosition: '-200% 0' }, to: { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [],
};
