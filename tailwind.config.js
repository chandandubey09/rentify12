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
          50:  '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#ea580c', // Darkened slightly for more mature orange Look
          600: '#c2410c',
          700: '#9a3412',
          800: '#7c2d12',
          900: '#431407',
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
        'glow':    '0 0 30px rgba(234,88,12,0.2)',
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
