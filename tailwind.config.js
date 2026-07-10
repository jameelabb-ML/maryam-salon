/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#1A1D20',
          soft: '#2A2E33',
          deep: '#121416',
        },
        pearl: '#F8F9FA',
        alabaster: '#F1EBE7',
        champagne: {
          DEFAULT: '#D49B8D',
          light: '#E8C3B8',
          deep: '#B97C6D',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.3em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
